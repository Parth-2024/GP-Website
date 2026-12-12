import { Resend } from "resend";
import { SERVICES_BY_SLUG } from "@/data/services";
import { ConsultationSchemaInput } from "@/lib/validation";
import {
  escapeHtml,
  formatReadableDate,
  getCurrentTimestampIST,
} from "@/lib/utils";

export interface EmailConfigStatus {
  configured: boolean;
  missingVars: string[];
}

export function getEmailConfigStatus(): EmailConfigStatus {
  const missingVars: string[] = [];
  if (!process.env.RESEND_API_KEY?.trim()) {
    missingVars.push("RESEND_API_KEY");
  }
  if (!process.env.GP_TECH_EMAIL?.trim()) {
    missingVars.push("GP_TECH_EMAIL");
  }
  if (!process.env.GP_TECH_FROM_EMAIL?.trim()) {
    missingVars.push("GP_TECH_FROM_EMAIL");
  }
  return {
    configured: missingVars.length === 0,
    missingVars,
  };
}

export interface SendConsultationEmailsResult {
  ok: boolean;
  errorCode?: "CONFIG_MISSING" | "EMAIL_DELIVERY_FAILED";
  errorMessage?: string;
  missingVars?: string[];
}

export async function sendConsultationEmails(
  payload: ConsultationSchemaInput
): Promise<SendConsultationEmailsResult> {
  const config = getEmailConfigStatus();
  if (!config.configured) {
    return {
      ok: false,
      errorCode: "CONFIG_MISSING",
      missingVars: config.missingVars,
      errorMessage:
        process.env.NODE_ENV === "development"
          ? `Email service is not configured. Missing environment variable(s): ${config.missingVars.join(", ")}. Please configure .env.local using .env.example before testing email delivery.`
          : "Consultation email delivery is currently unavailable due to server configuration. Please try again later.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const recipientEmail = process.env.GP_TECH_EMAIL!.trim();
  const fromEmail = process.env.GP_TECH_FROM_EMAIL!.trim();

  const resend = new Resend(apiKey);
  const serviceTitle = SERVICES_BY_SLUG[payload.service].title;
  const formattedDate = formatReadableDate(payload.preferredDate);
  const submittedAtIST = getCurrentTimestampIST();

  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safeCompany = escapeHtml(payload.company || "Not provided");
  const safePhone = escapeHtml(payload.phone || "Not provided");
  const safeService = escapeHtml(serviceTitle);
  const safeDate = escapeHtml(formattedDate);
  const safeTime = escapeHtml(payload.preferredTime);
  const safeRequirements = escapeHtml(payload.requirements).replaceAll(
    "\n",
    "<br />"
  );
  const safeTimestamp = escapeHtml(submittedAtIST);

  // Email 1: Notification to GP Tech (reply-to set to client email, never spoofing sender)
  const internalHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0B1220; line-height: 1.6; max-width: 640px; margin: 0 auto;">
      <div style="background-color: #0B1220; color: #F4F7FB; padding: 24px 28px; border-radius: 8px 8px 0 0;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #21C5E8;">Global Podium Technologies</p>
        <h1 style="margin: 8px 0 0; font-size: 22px; font-weight: 600;">New Consultation Request – GP Tech</h1>
      </div>
      <div style="border: 1px solid #E2E8F0; border-top: none; padding: 28px; border-radius: 0 0 8px 8px; background-color: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748B; width: 170px;">Client Name</td><td style="padding: 8px 0; font-weight: 600;">${safeName}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Email Address</td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #2878E5;">${safeEmail}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Company</td><td style="padding: 8px 0;">${safeCompany}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Phone Number</td><td style="padding: 8px 0;">${safePhone}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Selected Service</td><td style="padding: 8px 0; font-weight: 600;">${safeService}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Preferred Date</td><td style="padding: 8px 0;">${safeDate} (${escapeHtml(payload.preferredDate)})</td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Preferred Time</td><td style="padding: 8px 0;">${safeTime} (Asia/Kolkata)</td></tr>
          <tr><td style="padding: 8px 0; color: #64748B;">Submitted At</td><td style="padding: 8px 0;">${safeTimestamp}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #F4F7FB; border-left: 3px solid #2878E5; border-radius: 4px;">
          <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #475569;">Project Requirements</p>
          <p style="margin: 0; font-size: 14px; color: #0B1220;">${safeRequirements}</p>
        </div>
      </div>
    </div>
  `;

  const internalText = [
    "New Consultation Request – GP Tech",
    "",
    `Client Name: ${payload.fullName}`,
    `Email Address: ${payload.email}`,
    `Company: ${payload.company || "Not provided"}`,
    `Phone Number: ${payload.phone || "Not provided"}`,
    `Selected Service: ${serviceTitle}`,
    `Preferred Date: ${formattedDate} (${payload.preferredDate})`,
    `Preferred Time: ${payload.preferredTime} (Asia/Kolkata)`,
    `Submitted At: ${submittedAtIST}`,
    "",
    "Project Requirements:",
    payload.requirements,
  ].join("\n");

  const internalResult = await resend.emails.send({
    from: fromEmail,
    to: [recipientEmail],
    replyTo: payload.email,
    subject: "New Consultation Request – GP Tech",
    html: internalHtml,
    text: internalText,
  });

  if (internalResult.error) {
    console.error("[Consultation API] Internal notification send failed:", internalResult.error.name);
    return {
      ok: false,
      errorCode: "EMAIL_DELIVERY_FAILED",
      errorMessage:
        "We could not deliver your consultation request to our team right now. Please try again shortly.",
    };
  }

  // Email 2: Acknowledgement to Client
  const clientHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0B1220; line-height: 1.6; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #0B1220; color: #F4F7FB; padding: 24px 28px; border-radius: 8px 8px 0 0;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #21C5E8;">Global Podium Technologies</p>
        <h1 style="margin: 8px 0 0; font-size: 20px; font-weight: 600;">We Received Your Consultation Request</h1>
      </div>
      <div style="border: 1px solid #E2E8F0; border-top: none; padding: 28px; border-radius: 0 0 8px 8px; background-color: #FFFFFF;">
        <p style="margin-top: 0;">Hello ${safeName},</p>
        <p>Thank you for reaching out to Global Podium Technologies.</p>
        <p>
          We have successfully received your consultation request regarding
          <strong>${safeService}</strong>.
        </p>
        <div style="margin: 20px 0; padding: 14px 16px; background-color: #F4F7FB; border-radius: 6px; font-size: 14px;">
          <p style="margin: 0 0 4px;"><strong>Preferred Date:</strong> ${safeDate}</p>
          <p style="margin: 0;"><strong>Preferred Window:</strong> ${safeTime} (Asia/Kolkata)</p>
        </div>
        <p>
          Our team will review your requirements and contact you to discuss and confirm
          your appointment date and time. Please note that submitted dates and time
          windows are preferences and not yet a confirmed booking.
        </p>
        <p>We appreciate your interest in GP Tech.</p>
        <p style="margin-bottom: 0;">
          Best Regards,<br />
          <strong>Team GP Tech</strong><br />
          Global Podium Technologies
        </p>
      </div>
    </div>
  `;

  const clientText = [
    `Hello ${payload.fullName},`,
    "",
    "Thank you for reaching out to Global Podium Technologies.",
    "",
    `We have successfully received your consultation request regarding ${serviceTitle}.`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Window: ${payload.preferredTime} (Asia/Kolkata)`,
    "",
    "Our team will review your requirements and contact you to discuss your preferred appointment date and time.",
    "",
    "We appreciate your interest in GP Tech.",
    "",
    "Best Regards,",
    "Team GP Tech",
    "Global Podium Technologies",
  ].join("\n");

  const clientResult = await resend.emails.send({
    from: fromEmail,
    to: [payload.email],
    replyTo: recipientEmail,
    subject: "We Received Your Consultation Request – GP Tech",
    html: clientHtml,
    text: clientText,
  });

  if (clientResult.error) {
    console.error("[Consultation API] Client acknowledgement send failed:", clientResult.error.name);
    return {
      ok: false,
      errorCode: "EMAIL_DELIVERY_FAILED",
      errorMessage:
        "Your request reached our team, but the confirmation email to your inbox failed to send. Please verify your email address or try again.",
    };
  }

  return { ok: true };
}
