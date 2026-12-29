const allowedOrigins = new Set(["https://veloxlogist.com", "https://www.veloxlogist.com", "https://raw.githack.com"]);
const supportInbox = "support@veloxlogist.com";
const fromAddress = "Velox Logistics Website <tracking@veloxlogist.com>";
const logoUrl = "https://veloxlogist.com/Velox-Logistics-Logo-Email.png";
const recentRequests = new Map();

function response(body: Record<string, unknown>, status: number, origin: string | null) {
  const headers = new Headers({ "Content-Type": "application/json", "Vary": "Origin" });
  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Headers", "content-type");
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}
function clean(value: unknown, max = 2000): string {
  return String(value ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max);
}
function esc(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
}
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return response({}, 204, origin);
  if (req.method !== "POST") return response({ error: "Method not allowed." }, 405, origin);
  if (!origin || !allowedOrigins.has(origin)) return response({ error: "Request origin is not allowed." }, 403, null);

  const rawBody = await req.text();
  if (rawBody.length > 20000) return response({ error: "Submission is too large." }, 413, origin);

  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const previous = recentRequests.get(ip) || 0;
  if (now - previous < 15000) return response({ error: "Please wait before submitting another request." }, 429, origin);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    body = parsed as Record<string, unknown>;
  } catch { return response({ error: "Invalid submission." }, 400, origin); }

  if (clean(body.website, 200)) return response({ ok: true }, 200, origin);
  const startedAt = Number(body.formStartedAt || 0);
  if (!Number.isFinite(startedAt) || startedAt <= 0 || now - startedAt < 2500 || now - startedAt > 86400000) {
    return response({ error: "Please review the form and try again." }, 400, origin);
  }

  const type = clean(body.type, 40);
  if (!["contact", "quote", "shipment"].includes(type)) return response({ error: "Invalid request type." }, 400, origin);
  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 60);
  const message = clean(body.message, 4000);
  const details = (body.details && typeof body.details === "object" && !Array.isArray(body.details))
    ? body.details as Record<string, unknown> : {};
  if (!name || !validEmail(email)) return response({ error: "Please provide your name and a valid email address." }, 400, origin);

  const labels: Record<string, string> = { contact: "Customer Enquiry", quote: "Quote Request", shipment: "Shipment Request" };
  const safeDetails = Object.entries(details).slice(0, 30).map(([key, value]) =>
    [clean(key, 80), clean(value, 500)] as const
  ).filter(([key, value]) => key && value);
  const detailsHtml = safeDetails.length
    ? safeDetails.map(([key, value]) => `<p style="margin:6px 0"><strong>${esc(key)}:</strong> ${esc(value)}</p>`).join("")
    : "";
  const detailsText = safeDetails.map(([key, value]) => `${key}: ${value}`).join("\\n");
  const subject = `Velox Logistics — ${labels[type]}`;
  const html = `<div style="margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#222;background:#fff"><p style="margin:0 0 18px"><img src="${logoUrl}" alt="Velox Logistics" style="display:block;max-width:190px;max-height:54px"></p><p style="margin:0 0 8px"><strong>Velox Logistics — Website Submission</strong></p><h2 style="font-size:20px;font-weight:600;margin:0 0 18px">${esc(labels[type])}</h2><p style="margin:6px 0"><strong>Name:</strong> ${esc(name)}</p><p style="margin:6px 0"><strong>Email:</strong> ${esc(email)}</p><p style="margin:6px 0"><strong>Phone:</strong> ${esc(phone || "Not provided")}</p>${detailsHtml}<p style="margin:20px 0 6px"><strong>Message / Notes</strong></p><p style="margin:0 0 18px;white-space:pre-wrap">${esc(message || "No additional message provided.")}</p><hr style="border:0;border-top:1px solid #ddd;margin:20px 0"><p style="margin:0;color:#555;font-size:12px">Submitted through the official Velox Logistics website. Reply directly to this email to contact the customer.</p><p style="margin:14px 0 0;color:#555;font-size:12px">Velox Logistics · Customer Support</p></div>`;
  const plainText = `Velox Logistics — Website Submission

${labels[type]}

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
${detailsText ? detailsText + "\\n" : ""}
Message / Notes:
${message || "No additional message provided."}

Submitted through the official Velox Logistics website. Reply directly to this email to contact the customer.

Velox Logistics · Customer Support`;
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) return response({ error: "The support email service is temporarily unavailable. Please try again later." }, 503, origin);

  recentRequests.set(ip, now);
  for (const [key, timestamp] of recentRequests) if (now - timestamp > 60000) recentRequests.delete(key);
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: fromAddress, to: [supportInbox], reply_to: email, subject, html, text: plainText }),
    });
    const result = await sent.json().catch(() => ({}));
    if (!sent.ok || !result.id) {
      console.error("Resend rejected customer enquiry", { status: sent.status });
      return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
    }
    return response({ ok: true, messageId: result.id, message: type === "shipment" ? "Your shipment request has been sent to Velox Logistics for review. This is not a booking confirmation." : "Your request has been sent to Velox Logistics Support." }, 200, origin);
  } catch {
    return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
  }
});
