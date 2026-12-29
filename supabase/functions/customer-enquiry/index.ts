const allowedOrigins = new Set(["https://veloxlogist.com", "https://www.veloxlogist.com", "https://raw.githack.com"]);
const supportInbox = "support@veloxlogist.com";
const billingInbox = "billing@veloxlogist.com";
const fromAddress = "Velox Logistics Website <tracking@veloxlogist.com>";
const logoContent = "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";
const logoUrl = "cid:velox-logo";
const logoAttachment = { filename: "Velox-Logistics-Logo.png", content: logoContent, content_type: "image/png", content_id: "velox-logo" };

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (allowedOrigins.has(origin)) return true;
  try {
    const parsed = new URL(origin);
    return parsed.protocol === "https:"
      && parsed.hostname.endsWith(".vercel.app")
      && parsed.hostname.startsWith("velox-logistics-9rnr-");
  } catch {
    return false;
  }
}

function response(body: Record<string, unknown>, status: number, origin: string | null) {
  const headers = new Headers({ "Content-Type": "application/json", "Vary": "Origin" });
  if (isAllowedOrigin(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Headers", "content-type, authorization");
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

const supabaseUrl = Deno.env.get("SUPABASE_URL") || "https://msuoujruonzugtojukkq.supabase.co";
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
async function dbRequest(path: string, method = "GET", payload?: unknown, extra: Record<string,string> = {}) {
  if (!serviceKey) throw new Error("Support database service is unavailable.");
  const headers = new Headers({ apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json", ...extra });
  const result = await fetch(`${supabaseUrl}/rest/v1/${path}`, { method, headers, body: payload === undefined ? undefined : JSON.stringify(payload) });
  const data = await result.json().catch(() => null);
  if (!result.ok) throw new Error(data?.message || "Support database request failed.");
  return data;
}
async function consumeRateLimit(ip: string, action: string, maxRequests: number, windowSeconds = 600): Promise<boolean> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${action}:${ip}`));
  const bucketKey = Array.from(new Uint8Array(digest)).map(x => x.toString(16).padStart(2, "0")).join("");
  const allowed = await dbRequest("rpc/consume_customer_enquiry_rate_limit", "POST", {
    p_bucket_key: bucketKey,
    p_window_seconds: windowSeconds,
    p_max_requests: maxRequests
  });
  return allowed === true;
}
async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest)).map(x => x.toString(16).padStart(2,"0")).join("");
}
function makeToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes).map(x => x.toString(16).padStart(2,"0")).join("");
}
async function sendSupportEmail(to: string, subject: string, html: string, textBody: string, replyTo?: string) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) return false;
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method:"POST", headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},
      body:JSON.stringify({from:fromAddress,to:[to],reply_to:replyTo,subject,html,text:textBody,attachments:[logoAttachment]})
    });
    const result = await sent.json().catch(()=>({}));
    return sent.ok && !!result.id;
  } catch {
    console.error("Support email delivery request failed");
    return false;
  }
}
async function adminUser(req: Request) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.replace(/^Bearer\s+/i,"");
  if (!token || !serviceKey) return null;
  const check = await fetch(`${supabaseUrl}/auth/v1/user`, {headers:{apikey:serviceKey,Authorization:`Bearer ${token}`}});
  if (!check.ok) return null;
  const user = await check.json().catch(()=>null);
  if (!user?.id) return null;
  const admins = await dbRequest(`admin_users?user_id=eq.${encodeURIComponent(user.id)}&select=user_id&limit=1`);
  return admins?.length ? user : null;
}
async function handleSupportAction(req: Request, body: Record<string,unknown>, origin: string | null) {
  const action = clean(body.action,40);
  if (!["ai_chat","create_ticket","customer_message","get_thread","admin_reply","admin_status"].includes(action)) return null;
  const ticketNumber = clean(body.ticketNumber,40).toUpperCase();
  const message = clean(body.message,4000);
  if (action === "ai_chat") {
    const gatewayKey = Deno.env.get("AI_GATEWAY_API_KEY") || "";
    if (!gatewayKey) return response({ error: "The AI assistant is being configured. Please create a support ticket or email support@veloxlogist.com." }, 503, origin);
    const rawMessages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const messages = rawMessages.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const role = (item as Record<string, unknown>).role;
      const content = clean((item as Record<string, unknown>).content, 2000);
      if ((role !== "user" && role !== "assistant") || !content) return [];
      return [{ role, content }];
    });
    if (!messages.length || messages[messages.length - 1].role !== "user" ||
        messages.reduce((total, item) => total + item.content.length, 0) > 9000) {
      return response({ error: "Please send a shorter message so I can help." }, 400, origin);
    }
    const systemPrompt = [
      "You are the Velox Logistics virtual customer-care representative.",
      "Be professional, warm, concise, and clear. Use plain language.",
      "Help with general logistics services, shipment preparation, tracking guidance, support tickets, and how to contact Velox Logistics.",
      "Never invent shipment status, prices, delivery dates, service coverage, warehouse addresses, policies, or completed actions.",
      "You do not have access to live shipment records, billing systems, customer accounts, or ticket records. Never claim that you checked or changed them.",
      "For live shipment status, direct the customer to https://veloxlogist.com/tracking.html and ask them to enter their tracking number.",
      "For account-specific, payment, claims, missing shipment, or unresolved matters, offer a secure support ticket or support@veloxlogist.com.",
      "Never ask customers to share passwords, full payment-card details, bank credentials, or one-time codes.",
      "Do not promise a booking, pickup, refund, compensation, delivery time, or resolution.",
      "If uncertain, say so and offer to connect the customer with the Velox support team."
    ].join(" ");
    try {
      const completion = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${gatewayKey}`, "Content-Type": "application/json", "http-referer": "https://veloxlogist.com", "x-title": "Velox Logistics Customer Care" },
        body: JSON.stringify({
          model: "nvidia/nemotron-3.5-lightning-free",
          messages: [{ role: "system", content: systemPrompt }, ...messages],
          max_tokens: 450,
          temperature: 0.25
        }),
        signal: AbortSignal.timeout(25000)
      });
      const result = await completion.json().catch(() => ({}));
      const reply = clean(result?.choices?.[0]?.message?.content, 3000);
      if (!completion.ok || !reply) {
        console.error("Velox AI assistant request failed", { status: completion.status, code: result?.error?.code || null });
        return response({ error: "I’m having trouble responding right now. Please try again or create a support ticket." }, 502, origin);
      }
      return response({ ok: true, reply }, 200, origin);
    } catch (error) {
      console.error("Velox AI assistant request timed out or failed");
      return response({ error: "I’m temporarily unable to respond. Please try again or create a support ticket." }, 502, origin);
    }
  }
  if (action === "create_ticket") {
    const name=clean(body.name,120), email=clean(body.email,254).toLowerCase(), phone=clean(body.phone,60);
    const subject=clean(body.subject,180) || "Customer Support Request";
    const category=clean(body.category,40) || "general";
    if (!name || !validEmail(email) || message.length < 3) return response({error:"Enter your name, a valid email address and a message."},400,origin);
    const token=makeToken(), tokenHash=await hashToken(token);
    const date=new Date();
    const tokenExpiresAt=new Date(date.getTime()+30*24*60*60*1000).toISOString();
    const ticketNo=`VX-${date.toISOString().slice(0,10).replace(/-/g,"")}-${crypto.randomUUID().slice(0,6).toUpperCase()}`;
    const created=await dbRequest("support_tickets","POST",{ticket_number:ticketNo,customer_name:name,customer_email:email,customer_phone:phone,subject,category,status:"open",access_token_hash:tokenHash,access_token_expires_at:tokenExpiresAt,last_message_at:date.toISOString()},{Prefer:"return=representation"});
    const ticket=created?.[0];
    if(!ticket?.id) throw new Error("The support ticket could not be created.");
    await dbRequest("support_messages","POST",{ticket_id:ticket.id,sender_type:"customer",sender_name:name,message},{Prefer:"return=minimal"});
    const link=`https://veloxlogist.com/support.html?ticket=${encodeURIComponent(ticketNo)}&key=${encodeURIComponent(token)}`;
    const safeName=esc(name), safeSubject=esc(subject), safeMessage=esc(message);
    const internalHtml=`<p><img src="${logoUrl}" alt="Velox Logistics" width="180"></p><p><strong>New customer support ticket</strong></p><p><strong>Reference:</strong> ${ticketNo}<br><strong>Customer:</strong> ${safeName}<br><strong>Email:</strong> ${esc(email)}<br><strong>Phone:</strong> ${esc(phone||"Not provided")}<br><strong>Subject:</strong> ${safeSubject}</p><p>${safeMessage}</p><p>Reply from the Support Inbox in the Velox admin dashboard.</p>`;
    const customerHtml=`<p><img src="${logoUrl}" alt="Velox Logistics" width="180"></p><p>Hello ${safeName},</p><p>Your support request has been received. Your reference is <strong>${ticketNo}</strong>.</p><p>Continue the conversation securely using this link: <a href="${link}">Open your support conversation</a>.</p><p>Velox Logistics Customer Support</p>`;
    const [internalSent,customerSent]=await Promise.all([
      sendSupportEmail(supportInbox,`Velox Logistics — New Ticket ${ticketNo}: ${subject}`,internalHtml,`New ticket ${ticketNo}\n${name} <${email}>\n${subject}\n\n${message}`,email),
      sendSupportEmail(email,`Velox Logistics — Support Ticket ${ticketNo} Received`,customerHtml,`Hello ${name}, your support ticket ${ticketNo} has been received. Continue here: ${link}`,supportInbox)
    ]);
    return response({ok:true,ticketNumber:ticketNo,accessToken:token,accessTokenExpiresAt:tokenExpiresAt,internalEmailSent:internalSent,customerEmailSent:customerSent,message:"Your support request has been received."},200,origin);
  }
  if (action === "customer_message" || action === "get_thread") {
    const token=clean(body.accessToken,128);
    if (!ticketNumber || !token) return response({error:"Open your secure support link to continue."},400,origin);
    const rows=await dbRequest(`support_tickets?ticket_number=eq.${encodeURIComponent(ticketNumber)}&select=id,ticket_number,customer_name,customer_email,subject,status,access_token_hash,access_token_expires_at&limit=1`);
    const ticket=rows?.[0];
    if (!ticket || ticket.access_token_hash !== await hashToken(token)) return response({error:"This support link is invalid or has expired."},403,origin);
    if (!ticket.access_token_expires_at || Date.parse(ticket.access_token_expires_at) <= Date.now()) return response({error:"This support link has expired. Please contact Velox Logistics Support for assistance."},403,origin);
    if (action === "get_thread") {
      const messages=await dbRequest(`support_messages?ticket_id=eq.${ticket.id}&select=id,sender_type,sender_name,message,created_at&order=created_at.asc`);
      return response({ok:true,ticket:{ticketNumber:ticket.ticket_number,subject:ticket.subject,status:ticket.status},messages},200,origin);
    }
    if (message.length < 1) return response({error:"Enter a message before sending."},400,origin);
    await dbRequest("support_messages","POST",{ticket_id:ticket.id,sender_type:"customer",sender_name:ticket.customer_name,message},{Prefer:"return=minimal"});
    await dbRequest(`support_tickets?id=eq.${ticket.id}`,"PATCH",{last_message_at:new Date().toISOString(),status:"open"},{Prefer:"return=minimal"});
    const supportEmailSent=await sendSupportEmail(supportInbox,`Velox Logistics — Customer Reply ${ticketNumber}`,`<p><img src="${logoUrl}" width="180" alt="Velox Logistics"></p><p>New message on ticket <strong>${ticketNumber}</strong> from ${esc(ticket.customer_name)} (${esc(ticket.customer_email)}):</p><p>${esc(message)}</p><p>Open the Support Inbox in the admin dashboard to reply.</p>`,message,ticket.customer_email);
    return response({ok:true,supportEmailSent,message:supportEmailSent?"Your message has been sent.":"Your message is saved to the ticket, but the support email notification could not be confirmed."},200,origin);
  }
  const user=await adminUser(req);
  if (!user) return response({error:"Administrator access is required."},401,origin);
  if (action === "admin_reply") {
    if (!ticketNumber || !message) return response({error:"Ticket and reply message are required."},400,origin);
    const rows=await dbRequest(`support_tickets?ticket_number=eq.${encodeURIComponent(ticketNumber)}&select=id,customer_name,customer_email,status&limit=1`);
    const ticket=rows?.[0]; if(!ticket) return response({error:"Ticket not found."},404,origin);
    const sender=clean(user.email,254) || "Velox Support";
    await dbRequest("support_messages","POST",{ticket_id:ticket.id,sender_type:"admin",sender_name:"Velox Logistics Support",message},{Prefer:"return=minimal"});
    await dbRequest(`support_tickets?id=eq.${ticket.id}`,"PATCH",{last_message_at:new Date().toISOString(),status:"pending"},{Prefer:"return=minimal"});
    const sent=await sendSupportEmail(ticket.customer_email,`Velox Logistics — Reply to Ticket ${ticketNumber}`,`<p><img src="${logoUrl}" width="180" alt="Velox Logistics"></p><p>Hello ${esc(ticket.customer_name)},</p><p>Our support team replied to your ticket <strong>${ticketNumber}</strong>:</p><blockquote>${esc(message)}</blockquote><p>Continue the conversation using your original secure support link.</p><p>Velox Logistics Customer Support</p>`,message,supportInbox);
    return response({ok:true,emailSent:sent,message:"Your reply has been added to the ticket."},200,origin);
  }
  if (action === "admin_status") {
    const status=clean(body.status,20);
    if(!ticketNumber || !["open","pending","resolved","closed"].includes(status)) return response({error:"Select a valid ticket status."},400,origin);
    const updated=await dbRequest(`support_tickets?ticket_number=eq.${encodeURIComponent(ticketNumber)}&select=ticket_number`,"PATCH",{status,updated_at:new Date().toISOString()},{Prefer:"return=representation"});
    if(!Array.isArray(updated)||updated.length!==1) return response({error:"Ticket not found or could not be updated."},404,origin);
    return response({ok:true,message:"Ticket status updated."},200,origin);
  }
  return response({error:"Unsupported support action."},400,origin);
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return response({}, 204, origin);
  if (req.method !== "POST") return response({ error: "Method not allowed." }, 405, origin);
  if (!isAllowedOrigin(origin)) return response({ error: "Request origin is not allowed." }, 403, null);

  const rawBody = await req.text();
  if (rawBody.length > 20000) return response({ error: "Submission is too large." }, 413, origin);

  const ip = req.headers.get("cf-connecting-ip")?.trim() || "unknown";
  const now = Date.now();

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    body = parsed as Record<string, unknown>;
  } catch { return response({ error: "Invalid submission." }, 400, origin); }

  if (clean(body.website, 200)) return response({ ok: true }, 200, origin);

  const action = clean(body.action, 40);
  const formType = clean(body.type, 40);
  let rateLimit: { bucket: string; maximum: number } | null = null;
  if (action === "ai_chat") rateLimit = { bucket: "support-ai-chat", maximum: 20 };
  else if (action === "create_ticket") rateLimit = { bucket: "support-create", maximum: 4 };
  else if (action === "customer_message") rateLimit = { bucket: "support-message", maximum: 12 };
  else if (action === "get_thread") rateLimit = { bucket: "support-thread", maximum: 150 };
  else if (!action && ["contact", "quote", "shipment"].includes(formType)) rateLimit = { bucket: `form-${formType}`, maximum: 5 };

  if (rateLimit) {
    if (ip === "unknown") {
      return response({ error: "We are temporarily unable to verify this request. Please try again shortly." }, 503, origin);
    }
    try {
      const allowed = await consumeRateLimit(ip, rateLimit.bucket, rateLimit.maximum, 600);
      if (!allowed) return response({ error: "Too many requests. Please wait a few minutes and try again." }, 429, origin);
    } catch (error) {
      console.error("Customer enquiry rate limiter unavailable", error);
      return response({ error: "We are temporarily unable to accept submissions. Please try again shortly." }, 503, origin);
    }
  }

  const supportResult = await handleSupportAction(req, body, origin);
  if (supportResult) return supportResult;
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

  try {
    const recipient = type === "shipment" ? billingInbox : supportInbox;
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: fromAddress, to: [recipient], reply_to: email, subject, html, text: plainText, attachments: [logoAttachment] }),
    });
    const result = await sent.json().catch(() => ({}));
    if (!sent.ok || !result.id) {
      console.error("Resend rejected customer enquiry", { status: sent.status, type });
      return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
    }

    let customerAcknowledgementSent: boolean | null = null;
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
      try {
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
            attachments: [logoAttachment],
          }),
        });
        const ackResult = await ack.json().catch(() => ({}));
        customerAcknowledgementSent = ack.ok && !!ackResult.id;
        if (!customerAcknowledgementSent) {
          console.error("Shipment request received but customer acknowledgement email failed", { status: ack.status });
        }
      } catch (ackError) {
        customerAcknowledgementSent = false;
        console.error("Shipment request received but customer acknowledgement request failed", ackError);
      }
    }

    return response({
      ok: true,
      messageId: result.id,
      customerAcknowledgementSent,
      message: type === "shipment"
        ? customerAcknowledgementSent
          ? "Your shipment request has been received and the confirmation email has been sent."
          : "Your shipment request has been received, but the confirmation email could not be sent. Please contact billing@veloxlogist.com to confirm receipt."
        : "Your request has been sent to Velox Logistics Support."
    }, 200, origin);
  } catch {
    return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
  }
});
