import { NextRequest, NextResponse } from "next/server";
import { consultationSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendConsultationEmails } from "@/lib/email";
import { ConsultationApiResponse } from "@/types";

function getClientIdentifier(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "local-client";
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ConsultationApiResponse>> {
  try {
    const clientIp = getClientIdentifier(request);
    const rateLimit = checkRateLimit(clientIp);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMITED",
          message: `Too many consultation requests received from your connection. Please wait ${Math.ceil(rateLimit.retryAfterSeconds / 60)} minute(s) before trying again.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          code: "VALIDATION_ERROR",
          message: "Invalid request payload. Please submit valid JSON data.",
        },
        { status: 400 }
      );
    }

    const parsed = consultationSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string[]> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] ? String(issue.path[0]) : "form";
        if (!fieldErrors[key]) {
          fieldErrors[key] = [];
        }
        fieldErrors[key].push(issue.message);
      }

      return NextResponse.json(
        {
          success: false,
          code: "VALIDATION_ERROR",
          message: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot anti-spam check
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          success: false,
          code: "SPAM_DETECTED",
          message: "Submission rejected by spam protection.",
        },
        { status: 400 }
      );
    }

    const emailResult = await sendConsultationEmails(parsed.data);

    if (!emailResult.ok) {
      const status =
        emailResult.errorCode === "CONFIG_MISSING" ? 503 : 502;
      return NextResponse.json(
        {
          success: false,
          code: emailResult.errorCode ?? "EMAIL_DELIVERY_FAILED",
          message:
            emailResult.errorMessage ??
            "Unable to deliver consultation request emails at this time.",
        },
        { status }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Your consultation request has been received. Our team will review your request and contact you to confirm the appointment.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Consultation API] Unexpected error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_ERROR",
        message:
          "An unexpected error occurred while processing your consultation request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
