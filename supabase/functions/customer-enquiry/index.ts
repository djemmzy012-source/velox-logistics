const allowedOrigins = new Set(["https://veloxlogist.com", "https://www.veloxlogist.com", "https://raw.githack.com"]);
const supportInbox = "support@veloxlogist.com";
const billingInbox = "billing@veloxlogist.com";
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
  const detailsText = safeDetails.map(([key, value]) => `${key}: ${value}`).join("\n");
  const subject = `Velox Logistics — ${labels[type]}`;
  const html = `<p><img src="${logoUrl}" alt="Velox Logistics" width="180" style="display:block;height:auto;max-width:180px"></p>
<p><strong>Velox Logistics — Website Submission</strong></p>
<p><strong>${esc(labels[type])}</strong></p>
<p><strong>Name:</strong> ${esc(name)}<br>
<strong>Email:</strong> ${esc(email)}<br>
<strong>Phone:</strong> ${esc(phone || "Not provided")}</p>
${detailsHtml}
<p><strong>Message / Notes</strong><br>
${esc(message || "No additional message provided.").replace(/\\n/g, "<br>")}</p>
<p>Submitted through the official Velox Logistics website. Reply directly to this email to contact the customer.</p>
<p>Velox Logistics · ${type === "shipment" ? "Billing Team" : "Customer Support"}</p>`;
  const plainText = `Velox Logistics — Website Submission

${labels[type]}

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
${detailsText ? detailsText + "\\n" : ""}
Message / Notes:
${message || "No additional message provided."}

Submitted through the official Velox Logistics website. Reply directly to this email to contact the customer.

Velox Logistics · ${type === "shipment" ? "Billing Team" : "Customer Support"}`;
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) return response({ error: "The support email service is temporarily unavailable. Please try again later." }, 503, origin);

  recentRequests.set(ip, now);
  for (const [key, timestamp] of recentRequests) if (now - timestamp > 60000) recentRequests.delete(key);
  try {
    const recipient = type === "shipment" ? billingInbox : supportInbox;
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: fromAddress, to: [recipient], reply_to: email, subject, html, text: plainText }),
    });
    const result = await sent.json().catch(() => ({}));
    if (!sent.ok || !result.id) {
      console.error("Resend rejected customer enquiry", { status: sent.status, type });
      return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
    }

    if (type === "shipment") {
      const acknowledgementHtml = `<p><img src="${logoUrl}" alt="Velox Logistics" width="180" style="display:block;height:auto;max-width:180px"></p>
<p>Hello ${esc(name)},</p>
<p>We have received your shipment request. Our billing team is reviewing the details you submitted.</p>
<p>You will receive a follow-up email shortly with the next steps and payment instructions once the review is complete.</p>
<p>No payment has been taken. This message is not a shipment booking confirmation, and no tracking number has been created.</p>
<p>Thank you,<br>Velox Logistics Billing Team</p>`;
      const acknowledgementText = `Hello ${name},

We have received your shipment request. Our billing team is reviewing the details you submitted.

You will receive a follow-up email shortly with the next steps and payment instructions once the review is complete.

No payment has been taken. This message is not a shipment booking confirmation, and no tracking number has been created.

Thank you,
Velox Logistics Billing Team`;
      const ack = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Velox Logistics Billing <billing@veloxlogist.com>",
          to: [email],
          reply_to: billingInbox,
          subject: "Velox Logistics — Shipment Request Received",
          html: acknowledgementHtml,
          text: acknowledgementText,
        }),
      });
      const ackResult = await ack.json().catch(() => ({}));
      if (!ack.ok || !ackResult.id) {
        console.error("Shipment request received but customer acknowledgement email failed", { status: ack.status });
      }
    }

    return response({
      ok: true,
      messageId: result.id,
      message: type === "shipment"
        ? "Your shipment request has been received. A confirmation email is being sent to you. Our billing team will review your details and email payment instructions shortly. No payment has been taken and this is not a booking confirmation."
        : "Your request has been sent to Velox Logistics Support."
    }, 200, origin);
  } catch {
    return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
  }
});
