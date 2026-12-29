import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function cleanText(value: unknown, fallback = ""): string {
  const result = String(value ?? "").replace(/[\r\n\t]+/g, " ").trim();
  return result || fallback;
}

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
}

function formatStatus(value: unknown): string {
  return cleanText(value, "pending").replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405);

  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY || !RESEND_API_KEY) {
      console.error("Required environment variables are missing.");
      return jsonResponse({ error: "The notification service is not fully configured." }, 500);
    }

    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) {
      return jsonResponse({ error: "Authentication required." }, 401);
    }
    const accessToken = authorization.slice(7).trim();
    if (!accessToken) return jsonResponse({ error: "Invalid authorization token." }, 401);

    const authClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user }, error: authError } = await authClient.auth.getUser(accessToken);
    if (authError || !user) return jsonResponse({ error: "Invalid or expired session." }, 401);

    const adminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: adminRecord, error: adminError } = await adminClient
      .from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();

    if (adminError) {
      console.error("Admin authorization failed:", adminError.message);
      return jsonResponse({ error: "Could not verify administrator access." }, 500);
    }
    if (!adminRecord) return jsonResponse({ error: "Administrator access required." }, 403);

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") return jsonResponse({ error: "Invalid request body." }, 400);

    // Restricted inbox test: admin authentication has already succeeded above.
    // This branch is hard-locked to the owner's confirmed test inbox and never reads customer recipients.
    if (body.test_mode === true) {
      const testRecipient = cleanText(body.test_recipient).toLowerCase();
      const approvedTestInbox = "djemmzy012@gmail.com";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testRecipient) || testRecipient !== approvedTestInbox) {
        return jsonResponse({ error: "Test mode is restricted to the approved owner inbox." }, 403);
      }

      const testTracking = "VELOX-EMAIL-TEST";
      const testSubject = "Velox Logistics | Email Delivery Test";
      const testHtml = `<!doctype html><html><body style="margin:0;padding:32px 20px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#263445;"><main style="max-width:680px;margin:0 auto;"><table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;border-collapse:collapse;"><tr><td style="background:#173b63;padding:13px 17px;border-left:4px solid #c7a45b;"><div style="font-family:Arial,Helvetica,sans-serif;font-size:21px;line-height:1.15;font-weight:700;letter-spacing:2px;color:#ffffff;">VELOX</div><div style="margin-top:4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.2;font-weight:700;letter-spacing:3px;color:#d9bd7b;">LOGISTICS</div></td></tr></table><div style="border-top:2px solid #173b63;margin-bottom:28px;"></div><p style="margin:0 0 10px;font-size:12px;letter-spacing:1px;font-weight:bold;color:#68778a;">SYSTEM DELIVERY TEST</p><h1 style="margin:0 0 18px;font-size:24px;line-height:1.35;font-weight:600;color:#173b63;">Velox Logistics email test</h1><p style="margin:0 0 16px;font-size:15px;line-height:1.75;">This is a controlled test message from Velox Logistics, sent only to the approved owner test inbox. No customer or shipment recipient was contacted.</p><p style="margin:0 0 9px;font-size:14px;line-height:1.7;"><strong>Test reference:</strong> ${testTracking}</p><p style="margin:0 0 9px;font-size:14px;line-height:1.7;"><strong>Sender:</strong> tracking@veloxlogist.com</p><p style="margin:0 0 20px;font-size:14px;line-height:1.7;"><strong>Reply-to:</strong> support@veloxlogist.com</p><p style="margin:0 0 28px;font-size:14px;line-height:1.7;">Please check that the company identity, sender details and formatting display correctly in your inbox.</p><div style="border-top:1px solid #dce4ee;margin-top:30px;padding-top:20px;font-size:12px;line-height:1.9;color:#68778a;"><p style="margin:0 0 12px;color:#263445;font-size:13px;">Thank you for choosing Velox Logistics.</p><strong style="color:#173b63;font-size:13px;letter-spacing:.3px;">VELOX LOGISTICS</strong><br><a href="https://veloxlogist.com" style="color:#173b63;text-decoration:none;">veloxlogist.com</a><br><a href="mailto:support@veloxlogist.com" style="color:#173b63;text-decoration:none;">support@veloxlogist.com</a><br>+1 (559) 508-3927<p style="margin:14px 0 0;color:#8793a2;font-size:11px;">For assistance with this notification, please contact our support team.</p></div></main></body></html>`;
      const testText = [
        "VELOX LOGISTICS — SYSTEM DELIVERY TEST", "",
        "This is a controlled test message sent only to the approved owner test inbox.",
        "No customer or shipment recipient was contacted.", "",
        `Test reference: ${testTracking}`,
        "Sender: tracking@veloxlogist.com",
        "Reply-to: support@veloxlogist.com", "",
        "Please check the company identity and email formatting.",
        "Thank you for choosing Velox Logistics.", "VELOX LOGISTICS", "https://veloxlogist.com",
        "support@veloxlogist.com", "+1 (559) 508-3927",
      ].join("\n");

      const testResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Velox Logistics | Tracking & Trace <tracking@veloxlogist.com>",
          reply_to: "support@veloxlogist.com",
          to: [approvedTestInbox],
          subject: testSubject,
          html: testHtml,
          text: testText,
        }),
      });
      const testResult = await testResponse.json().catch(() => ({}));
      if (!testResponse.ok) {
        console.error("Velox owner inbox test failed:", { status: testResponse.status, error: testResult });
        return jsonResponse({ success: false, test_mode: true, error: "The owner inbox test could not be accepted by the email provider." }, 502);
      }
      console.log("Velox owner inbox test accepted by Resend:", { test_mode: true, reference: testTracking, providerAccepted: true });
      return jsonResponse({
        success: true,
        test_mode: true,
        message: "Controlled test notification accepted for delivery to the approved owner inbox only.",
        test_reference: testTracking,
        sent_count: 1,
        email_id: testResult.id,
      });
    }

    const trackingNumber = cleanText(body.tracking_number);
    const event = cleanText(body.event);
    if (!trackingNumber) return jsonResponse({ error: "Tracking number is required." }, 400);
    if (!["created", "approved", "status_update"].includes(event)) {
      return jsonResponse({ error: "Unsupported notification event." }, 400);
    }

    const { data: shipmentRow, error: shipmentError } = await adminClient
      .from("shipments").select("tracking_number, data")
      .eq("tracking_number", trackingNumber).maybeSingle();

    if (shipmentError) {
      console.error("Shipment lookup failed:", shipmentError.message);
      return jsonResponse({ error: "Could not retrieve shipment." }, 500);
    }
    if (!shipmentRow?.data) return jsonResponse({ error: "Shipment not found." }, 404);

    const shipment = shipmentRow.data as Record<string, any>;
    const status = cleanText(shipment.status, "pending").toLowerCase().replace(/[\s-]+/g, "_");
    // Only the explicit admin-set approval flag authorizes tracking notifications.
    // A non-pending status by itself is not proof of approval (legacy or malformed rows).
    const approved = shipment.approved === true;
    if ((event === "approved" || event === "status_update") && (!approved || status === "pending")) {
      return jsonResponse({
        error: event === "approved"
          ? "This shipment has not been explicitly approved. No tracking notification was sent."
          : "Shipment is awaiting approval. Status notifications are disabled."
      }, 409);
    }

    const sender = typeof shipment.senderEmail === "string" ? shipment.senderEmail.trim().toLowerCase() : "";
    const receiver = typeof shipment.receiverEmail === "string" ? shipment.receiverEmail.trim().toLowerCase() : "";
    const validEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const recipients = (event === "created" || event === "approved" ? [sender] : [sender, receiver])
      .filter((email, index, all) => validEmail(email) && all.indexOf(email) === index);

    if (!recipients.length) {
      return jsonResponse({ error: "A valid sender email address is required for this notification." }, 400);
    }

    const customer = cleanText(shipment.customer || shipment.receiverName || shipment.senderName, "Valued Customer");
    const origin = [shipment.fromCity, shipment.fromCountry].filter(Boolean).join(", ") || "Awaiting confirmation";
    const destination = [shipment.toCity, shipment.toCountry].filter(Boolean).join(", ") || "Awaiting confirmation";
    const service = cleanText(shipment.service, "Standard");
    const weight = shipment.weight ? cleanText(shipment.weight) + " kg" : "Not specified";
    const statusLabel = formatStatus(status);
    const isCreated = event === "created";
    const isApproved = event === "approved";

    const messages: Record<string, { subject: string; heading: string; message: string; next: string }> = {
      pending: {
        subject: "Shipment Registered",
        heading: "Your shipment has been registered",
        message: "Your shipment has been registered in the Velox Logistics tracking system.",
        next: "Your shipment is awaiting its next processing stage. Use your tracking reference to follow future updates.",
      },
      in_transit: {
        subject: "Shipment In Transit",
        heading: "Your shipment is on its way",
        message: "Your shipment is currently in transit towards its destination.",
        next: "Further tracking updates will be provided as your shipment progresses.",
      },
      customs_hold: {
        subject: "Customs Clearance Update",
        heading: "Your shipment is undergoing customs clearance",
        message: "Your shipment is currently being held for customs processing or review.",
        next: "If documentation or action is required, please contact our support team.",
      },
      out_for_delivery: {
        subject: "Shipment Out for Delivery",
        heading: "Your shipment is out for delivery",
        message: "Your shipment has reached the final delivery stage and is marked as out for delivery.",
        next: "Please make arrangements to receive your shipment and follow tracking for further updates.",
      },
      delivered: {
        subject: "Shipment Delivered",
        heading: "Your shipment has been marked as delivered",
        message: "Our tracking system now records this shipment as delivered.",
        next: "If you have not received your shipment or need assistance, please contact our support team.",
      },
    };

    const notice = messages[status] || {
      subject: "Shipment Status Update",
      heading: "Your shipment information has been updated",
      message: "Your shipment record has received a new status update.",
      next: "Use your tracking reference to follow your shipment's progress or contact our support team.",
    };
    const heading = isCreated
      ? "We have received your shipment request"
      : isApproved
        ? "Your shipment has been approved"
        : notice.heading;
    const message = isCreated
      ? "Thank you for choosing Velox Logistics. We have received your shipment details and our team will review them. Your shipment is not yet approved, and tracking information will be issued after approval."
      : isApproved
        ? "Your shipment request has been reviewed and approved. Your tracking number is now active, and you can use the tracking link below to follow its progress."
        : notice.message;
    const subject = isCreated
      ? "Velox Logistics | Shipment Request Received"
      : isApproved
        ? `Velox Logistics | Shipment Approved - ${trackingNumber}`
        : `Velox Logistics | ${notice.subject} - ${trackingNumber}`;

    const history = Array.isArray(shipment.locationHistory) ? shipment.locationHistory : [];
    const historyRows = history.slice(-6).map((item: Record<string, any>) => {
      const place = [item.city, item.country].filter(Boolean).join(", ") || cleanText(item.location, "Location update");
      const label = formatStatus(item.status || item.description || "Shipment update");
      const date = cleanText(item.date || item.timestamp || item.updatedAt);
      return { place, label, date };
    });

    const historyHtml = historyRows.length
      ? `<h3 style="font-size:15px;margin:26px 0 10px;color:#172b4d;">Shipment history</h3><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${historyRows.map((row) => `<tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:13px;color:#263445;"><strong>${escapeHtml(row.label)}</strong><br>${escapeHtml(row.place)}</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:12px;color:#68778a;">${escapeHtml(row.date)}</td></tr>`).join("")}</table>`
      : "";

    const trackingUrl = "https://veloxlogist.com/tracking.html";
    const logoHtml = '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;border-collapse:collapse;"><tr><td style="background:#173b63;padding:13px 17px;border-left:4px solid #c7a45b;"><div style="font-family:Arial,Helvetica,sans-serif;font-size:21px;line-height:1.15;font-weight:700;letter-spacing:2px;color:#ffffff;">VELOX</div><div style="margin-top:4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.2;font-weight:700;letter-spacing:3px;color:#d9bd7b;">LOGISTICS</div></td></tr></table>';
    const safeTracking = escapeHtml(trackingNumber);
    const safeCustomer = escapeHtml(customer);
    const safeStatus = escapeHtml(statusLabel);
    const safeOrigin = escapeHtml(origin);
    const safeDestination = escapeHtml(destination);
    const safeService = escapeHtml(service);
    const safeWeight = escapeHtml(weight);
    const safeHeading = escapeHtml(heading);
    const safeMessage = escapeHtml(message);
    const safeNext = escapeHtml(notice.next);
    const holdReason = status === "customs_hold" && shipment.holdReason
      ? `<p style="margin:12px 0;color:#263445;"><strong>Additional information:</strong> ${escapeHtml(shipment.holdReason)}</p>`
      : "";

    const shipmentDetails = `<tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;color:#68778a;font-size:13px;">Origin</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:14px;">${safeOrigin}</td></tr><tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;color:#68778a;font-size:13px;">Destination</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:14px;">${safeDestination}</td></tr><tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;color:#68778a;font-size:13px;">Service</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:14px;">${safeService}</td></tr><tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;color:#68778a;font-size:13px;">Package weight</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:14px;">${safeWeight}</td></tr>`;
    const trackingDetails = isCreated ? "" : `<tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;color:#68778a;font-size:13px;">Tracking number</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:14px;font-weight:bold;">${safeTracking}</td></tr><tr><td style="padding:9px 0;border-bottom:1px solid #e8edf2;color:#68778a;font-size:13px;">Current status</td><td align="right" style="padding:9px 0;border-bottom:1px solid #e8edf2;font-size:14px;font-weight:bold;">${safeStatus}</td></tr>`;
    const trackingAction = isCreated ? "" : `<p style="margin:22px 0 28px;"><a href="${trackingUrl}" style="display:inline-block;color:#ffffff;background:#173b63;text-decoration:none;padding:12px 20px;font-size:14px;font-weight:bold;">Track your shipment</a></p>`;
    const html = `<!doctype html><html><body style="margin:0;padding:32px 20px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#263445;"><main style="max-width:680px;margin:0 auto;">${logoHtml}<div style="border-top:2px solid #173b63;margin-bottom:28px;"></div><p style="margin:0 0 10px;font-size:14px;line-height:1.7;">Dear ${safeCustomer},</p><h1 style="margin:0 0 16px;font-size:24px;line-height:1.35;font-weight:600;color:#173b63;">${safeHeading}</h1><p style="margin:0 0 22px;font-size:15px;line-height:1.75;">${safeMessage}</p><h2 style="margin:0 0 12px;font-size:16px;font-weight:600;color:#173b63;">${isCreated ? "Request details" : "Shipment information"}</h2><div style="font-size:14px;line-height:1.9;">${trackingDetails.replace(/<tr><td[^>]*>(.*?)<\/td><td[^>]*>(.*?)<\/td><\/tr>/g, '<p style="margin:0 0 7px;"><strong>$1:</strong> $2</p>')}${shipmentDetails.replace(/<tr><td[^>]*>(.*?)<\/td><td[^>]*>(.*?)<\/td><\/tr>/g, '<p style="margin:0 0 7px;"><strong>$1:</strong> $2</p>')}</div>${isCreated ? "" : historyHtml.replace(/<h3[^>]*>(.*?)<\/h3>/, '<h2 style="margin:24px 0 10px;font-size:16px;color:#173b63;">$1</h2>')}${isCreated ? "" : holdReason}${isCreated ? "" : '<p style="margin:18px 0;font-size:14px;line-height:1.7;">' + escapeHtml(notice.next) + '</p>'}${isCreated ? '<p style="margin:18px 0;font-size:14px;line-height:1.7;">Our team will contact you once the review is complete. No tracking number or shipment receipt has been issued at this stage.</p>' : ""}${trackingAction.replace(/<p[^>]*><a href="([^"]+)"[^>]*>(.*?)<\/a><\/p>/, '<p style="margin:22px 0;font-size:14px;"><a href="$1" style="color:#173b63;text-decoration:underline;font-weight:bold;">$2</a></p>')}<div style="border-top:1px solid #dce4ee;margin-top:30px;padding-top:20px;font-size:12px;line-height:1.9;color:#68778a;"><p style="margin:0 0 12px;color:#263445;font-size:13px;">Thank you for choosing Velox Logistics.</p><strong style="color:#173b63;font-size:13px;letter-spacing:.3px;">VELOX LOGISTICS</strong><br><a href="https://veloxlogist.com" style="color:#173b63;text-decoration:none;">veloxlogist.com</a><br><a href="mailto:support@veloxlogist.com" style="color:#173b63;text-decoration:none;">support@veloxlogist.com</a><br>+1 (559) 508-3927<p style="margin:14px 0 0;color:#8793a2;font-size:11px;">For assistance with this notification, please contact our support team.</p></div></main></body></html>`;

    const textBody = [
      `Dear ${customer},`, "", heading, "", message, "",
      isCreated ? "REQUEST DETAILS" : "SHIPMENT INFORMATION",
      ...(isCreated ? [] : [`Tracking Number: ${trackingNumber}`, `Current Status: ${statusLabel}`]),
      `Origin: ${origin}`, `Destination: ${destination}`, `Service: ${service}`,
      `Package Weight: ${weight}`, "",
      ...(isCreated ? [] : historyRows.flatMap((row) => [`${row.label}: ${row.place}${row.date ? " - " + row.date : ""}`])),
      "", isCreated ? "Our team will contact you once the review is complete. No tracking number or shipment receipt has been issued at this stage." : notice.next,
      ...(isCreated ? [] : ["", `Track your shipment: ${trackingUrl}`]), "",
      "Thank you for choosing Velox Logistics.", "VELOX LOGISTICS", "https://veloxlogist.com", "support@veloxlogist.com", "+1 (559) 508-3927",
    ].join("\n");

    // Send one message per recipient so sender and receiver email addresses remain private.
    const deliveryResults: Array<{ recipient: string; id?: string; error?: unknown }> = [];
    for (const recipient of recipients) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: isCreated
            ? "Velox Logistics Shipment Desk <info@veloxlogist.com>"
            : "Velox Logistics Tracking & Trace <tracking@veloxlogist.com>",
          reply_to: "support@veloxlogist.com",
          to: [recipient],
          subject,
          html,
          text: textBody,
        }),
      });

      const resendResult = await resendResponse.json().catch(() => ({}));
      if (!resendResponse.ok) {
        console.error("Resend delivery error:", { recipient, result: resendResult });
        deliveryResults.push({ recipient, error: resendResult });
      } else {
        deliveryResults.push({ recipient, id: resendResult.id });
      }
    }

    const sentCount = deliveryResults.filter((result) => result.id).length;
    const failedCount = deliveryResults.length - sentCount;
    console.log("Velox notification delivery results:", {
      trackingNumber, status, event, recipientCount: recipients.length, sentCount, failedCount,
    });

    if (failedCount > 0) {
      return jsonResponse({
        success: false,
        error: sentCount > 0
          ? "The notification was sent to some recipients but not all."
          : "The notification email could not be sent.",
        recipient_count: recipients.length,
        sent_count: sentCount,
        failed_count: failedCount,
      }, 502);
    }

    return jsonResponse({
      success: true,
      message: "Shipment notification accepted for delivery.",
      tracking_number: trackingNumber,
      shipment_status: status,
      notification_type: isCreated ? "Shipment Request Received" : isApproved ? "Shipment Approved" : notice.subject,
      recipient_count: recipients.length,
      sent_count: sentCount,
      email_ids: deliveryResults.map((result) => result.id),
    });
  } catch (error) {
    console.error("Shipment notification error:", error instanceof Error ? error.message : error);
    return jsonResponse({ error: "An unexpected notification error occurred." }, 500);
  }
});
