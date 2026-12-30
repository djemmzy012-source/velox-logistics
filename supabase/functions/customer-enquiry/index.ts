const allowedOrigins = new Set(["https://veloxlogist.com", "https://www.veloxlogist.com", "https://raw.githack.com"]);
const supportInbox = "support@veloxlogist.com";
const billingInbox = "billing@veloxlogist.com";
const fromAddress = "Velox Logistics Website <tracking@veloxlogist.com>";
const brandHeader = '<div style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:21px;line-height:1.2;font-weight:800;letter-spacing:1.2px;color:#0B2348;">VELOX <span style="color:#E6A323;">LOGISTICS</span></div>';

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
      body:JSON.stringify({from:fromAddress,to:[to],reply_to:replyTo,subject,html,text:textBody})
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
    const idempotencyKey=clean(body.idempotencyKey,64).toLowerCase();
    if (!name || !validEmail(email) || message.length < 3) return response({error:"Enter your name, a valid email address and a message."},400,origin);
    if (!/^[a-f0-9]{64}$/.test(idempotencyKey)) return response({error:"Please refresh the form and try again."},400,origin);
    const existing=await dbRequest(`support_tickets?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}&select=ticket_number,access_token_expires_at&limit=1`);
    if(existing?.[0]) return response({ok:true,ticketNumber:existing[0].ticket_number,accessToken:idempotencyKey,accessTokenExpiresAt:existing[0].access_token_expires_at,internalEmailSent:false,customerEmailSent:false,duplicate:true,message:"Your support request is already received."},200,origin);
    const token=idempotencyKey, tokenHash=await hashToken(token);
    const date=new Date();
    const tokenExpiresAt=new Date(date.getTime()+30*24*60*60*1000).toISOString();
    const ticketNo=`VX-${date.toISOString().slice(0,10).replace(/-/g,"")}-${crypto.randomUUID().slice(0,6).toUpperCase()}`;
    let created;
    try {
      created=await dbRequest("support_tickets","POST",{ticket_number:ticketNo,idempotency_key:idempotencyKey,customer_name:name,customer_email:email,customer_phone:phone,subject,category,status:"open",access_token_hash:tokenHash,access_token_expires_at:tokenExpiresAt,last_message_at:date.toISOString()},{Prefer:"return=representation"});
    } catch (error) {
      const duplicate=await dbRequest(`support_tickets?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}&select=ticket_number,access_token_expires_at&limit=1`);
      if(duplicate?.[0]) return response({ok:true,ticketNumber:duplicate[0].ticket_number,accessToken:idempotencyKey,accessTokenExpiresAt:duplicate[0].access_token_expires_at,internalEmailSent:false,customerEmailSent:false,duplicate:true,message:"Your support request is already received."},200,origin);
      throw error;
    }
    const ticket=created?.[0];
    if(!ticket?.id) throw new Error("The support ticket could not be created.");
    await dbRequest("support_messages","POST",{ticket_id:ticket.id,sender_type:"customer",sender_name:name,message},{Prefer:"return=minimal"});
    const link=`https://veloxlogist.com/support.html?ticket=${encodeURIComponent(ticketNo)}&key=${encodeURIComponent(token)}`;
    const safeName=esc(name), safeSubject=esc(subject), safeMessage=esc(message);
    const internalHtml=`${brandHeader}<p><strong>New customer support ticket</strong></p><p><strong>Reference:</strong> ${ticketNo}<br><strong>Customer:</strong> ${safeName}<br><strong>Email:</strong> ${esc(email)}<br><strong>Phone:</strong> ${esc(phone||"Not provided")}<br><strong>Subject:</strong> ${safeSubject}</p><p>${safeMessage}</p><p>Reply from the Support Inbox in the Velox admin dashboard.</p>`;
    const customerHtml=`${brandHeader}<p>Hello ${safeName},</p><p>Your support request has been received. Your reference is <strong>${ticketNo}</strong>.</p><p>Continue the conversation securely using this link: <a href="${link}">Open your support conversation</a>.</p><p>Velox Logistics Customer Support</p>`;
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
    const supportEmailSent=await sendSupportEmail(supportInbox,`Velox Logistics — Customer Reply ${ticketNumber}`,`${brandHeader}<p>New message on ticket <strong>${ticketNumber}</strong> from ${esc(ticket.customer_name)} (${esc(ticket.customer_email)}):</p><p>${esc(message)}</p><p>Open the Support Inbox in the admin dashboard to reply.</p>`,message,ticket.customer_email);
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
    const sent=await sendSupportEmail(ticket.customer_email,`Velox Logistics — Reply to Ticket ${ticketNumber}`,`${brandHeader}<p>Hello ${esc(ticket.customer_name)},</p><p>Our support team replied to your ticket <strong>${ticketNumber}</strong>:</p><blockquote>${esc(message)}</blockquote><p>Continue the conversation using your original secure support link.</p><p>Velox Logistics Customer Support</p>`,message,supportInbox);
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
  const html = `${brandHeader}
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
      body: JSON.stringify({ from: fromAddress, to: [recipient], reply_to: email, subject, html, text: plainText }),
    });
    const result = await sent.json().catch(() => ({}));
    if (!sent.ok || !result.id) {
      console.error("Resend rejected customer enquiry", { status: sent.status, type });
      return response({ error: "We couldn't send your request right now. Please try again or email support@veloxlogist.com." }, 502, origin);
    }

    let customerAcknowledgementSent: boolean | null = null;
    if (type === "shipment") {
      const acknowledgementHtml = `${brandHeader}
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
