"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Send,
} from "lucide-react";
import {
  ConsultationApiResponse,
  ConsultationFormValues,
  ServiceSlug,
  TIME_SLOTS,
} from "@/types";
import { SERVICES, SERVICES_BY_SLUG } from "@/data/services";
import {
  consultationSchema,
  ConsultationSchemaInput,
} from "@/lib/validation";
import { formatReadableDate, getTodayISTString, cn } from "@/lib/utils";

interface ConsultationFormProps {
  initialService?: ServiceSlug;
}

const subscribeNoop = () => () => {};

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | {
      status: "success";
      message: string;
      summary: {
        serviceTitle: string;
        preferredDate: string;
        preferredTime: string;
        email: string;
      };
    }
  | { status: "error"; message: string };

export function ConsultationForm({
  initialService,
}: ConsultationFormProps) {
  const minDateIST = useSyncExternalStore(
    subscribeNoop,
    () => getTodayISTString(),
    () => ""
  );
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<ConsultationSchemaInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      phone: "",
      service: initialService ?? "web-app-development",
      preferredDate: "",
      preferredTime: TIME_SLOTS[0],
      requirements: "",
      website: "",
    },
  });

  // Sync service selection if navigated via a contextual service CTA
  useEffect(() => {
    if (initialService) {
      setValue("service", initialService);
    }
  }, [initialService, setValue]);

  const onSubmit = async (data: ConsultationSchemaInput) => {
    if (submissionState.status === "submitting") {
      return;
    }

    setSubmissionState({ status: "submitting" });

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as ConsultationApiResponse;

      if (!response.ok || !result.success) {
        if (result.fieldErrors) {
          for (const [field, messages] of Object.entries(result.fieldErrors)) {
            if (messages.length > 0) {
              setError(field as keyof ConsultationFormValues, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setSubmissionState({
          status: "error",
          message:
            result.message ||
            "Unable to submit your consultation request. Please try again.",
        });
        return;
      }

      setSubmissionState({
        status: "success",
        message: result.message,
        summary: {
          serviceTitle: SERVICES_BY_SLUG[data.service].title,
          preferredDate: formatReadableDate(data.preferredDate),
          preferredTime: data.preferredTime,
          email: data.email,
        },
      });
    } catch {
      setSubmissionState({
        status: "error",
        message:
          "Network error while submitting your request. Please check your connection and try again.",
      });
    }
  };

  if (submissionState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-500/35 bg-white p-7 shadow-sm sm:p-10"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Request Submitted — Pending Confirmation
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-[#0B1220]">
              Consultation Request Received
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              {submissionState.message}
            </p>
          </div>
        </div>

        <div className="mt-7 rounded-xl border border-[#DBE4F0] bg-[#F4F7FB] p-5 text-sm text-[#334155]">
          <p className="font-semibold text-[#0B1220]">Request Summary</p>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64748B]">
                Interested Service
              </dt>
              <dd className="mt-0.5 font-medium text-[#0B1220]">
                {submissionState.summary.serviceTitle}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64748B]">
                Acknowledgement Sent To
              </dt>
              <dd className="mt-0.5 font-medium text-[#0B1220]">
                {submissionState.summary.email}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64748B]">
                Preferred Date
              </dt>
              <dd className="mt-0.5 font-medium text-[#0B1220]">
                {submissionState.summary.preferredDate}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64748B]">
                Preferred Time Window (Asia/Kolkata)
              </dt>
              <dd className="mt-0.5 font-medium text-[#0B1220]">
                {submissionState.summary.preferredTime}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-[#475569]">
            Note: Your preferred date and time represent a scheduling
            preference, not a confirmed calendar booking, until our team confirms
            with you by email.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              reset({
                fullName: "",
                email: "",
                company: "",
                phone: "",
                service: initialService ?? "web-app-development",
                preferredDate: "",
                preferredTime: TIME_SLOTS[0],
                requirements: "",
                website: "",
              });
              setSubmissionState({ status: "idle" });
            }}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#DBE4F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#2878E5] hover:text-[#2878E5]"
          >
            Submit Another Request
          </button>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14243B]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    );
  }

  const isSubmitting = submissionState.status === "submitting";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#DBE4F0] bg-white p-6 shadow-sm sm:p-9"
    >
      <div className="border-b border-[#E2E8F0] pb-5">
        <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
          Request a Consultation
        </h2>
        <p className="mt-1.5 text-sm text-[#475569]">
          Fields marked with <span className="font-semibold text-[#DC2626]">*</span>{" "}
          are required. All consultation times are in{" "}
          <strong className="text-[#0B1220]">Asia/Kolkata (IST)</strong>.
        </p>
      </div>

      {/* Server / API Error Banner */}
      {submissionState.status === "error" && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Unable to Complete Request</p>
            <p className="mt-1 leading-relaxed">{submissionState.message}</p>
          </div>
        </div>
      )}

      {/* Honeypot Anti-Spam Field (Hidden from visual users & keyboard tab order) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-field">Leave this field blank</label>
        <input
          id="website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#0B1220]"
          >
            Full Name <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.fullName ? "border-red-500" : "border-[#CBD5E1]"
            )}
          />
          {errors.fullName && (
            <p
              id="fullName-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName.message}</span>
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[#0B1220]"
          >
            Email Address <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.email ? "border-red-500" : "border-[#CBD5E1]"
            )}
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email.message}</span>
            </p>
          )}
        </div>

        {/* Company / Organization (Optional) */}
        <div>
          <label
            htmlFor="company"
            className="block text-sm font-semibold text-[#0B1220]"
          >
            Company / Organization{" "}
            <span className="font-normal text-[#64748B]">(Optional)</span>
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Company or startup name"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.company ? "border-red-500" : "border-[#CBD5E1]"
            )}
          />
          {errors.company && (
            <p
              id="company-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.company.message}</span>
            </p>
          )}
        </div>

        {/* Phone Number (Optional) */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-[#0B1220]"
          >
            Phone Number{" "}
            <span className="font-normal text-[#64748B]">(Optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.phone ? "border-red-500" : "border-[#CBD5E1]"
            )}
          />
          {errors.phone && (
            <p
              id="phone-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone.message}</span>
            </p>
          )}
        </div>

        {/* Interested Service */}
        <div className="sm:col-span-2">
          <label
            htmlFor="service"
            className="block text-sm font-semibold text-[#0B1220]"
          >
            Interested Service <span className="text-[#DC2626]">*</span>
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.service ? "border-red-500" : "border-[#CBD5E1]"
            )}
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.slug}>
                {svc.title}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id="service-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.service.message}</span>
            </p>
          )}
        </div>

        {/* Preferred Appointment Date */}
        <div>
          <label
            htmlFor="preferredDate"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#0B1220]"
          >
            <Calendar className="h-4 w-4 text-[#2878E5]" aria-hidden="true" />
            <span>
              Preferred Appointment Date{" "}
              <span className="text-[#DC2626]">*</span>
            </span>
          </label>
          <input
            id="preferredDate"
            type="date"
            min={minDateIST || undefined}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={
              errors.preferredDate ? "preferredDate-error" : "preferredDate-help"
            }
            {...register("preferredDate")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.preferredDate ? "border-red-500" : "border-[#CBD5E1]"
            )}
          />
          <p id="preferredDate-help" className="mt-1 text-xs text-[#64748B]">
            Today or a future date in Asia/Kolkata (IST).
          </p>
          {errors.preferredDate && (
            <p
              id="preferredDate-error"
              role="alert"
              className="mt-1 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredDate.message}</span>
            </p>
          )}
        </div>

        {/* Preferred Time Slot */}
        <div>
          <label
            htmlFor="preferredTime"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#0B1220]"
          >
            <Clock className="h-4 w-4 text-[#2878E5]" aria-hidden="true" />
            <span>
              Preferred Time Slot (IST) <span className="text-[#DC2626]">*</span>
            </span>
          </label>
          <select
            id="preferredTime"
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={
              errors.preferredTime ? "preferredTime-error" : "preferredTime-help"
            }
            {...register("preferredTime")}
            className={cn(
              "mt-1.5 block min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.preferredTime ? "border-red-500" : "border-[#CBD5E1]"
            )}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot} IST
              </option>
            ))}
          </select>
          <p id="preferredTime-help" className="mt-1 text-xs text-[#64748B]">
            Preferred window only — not guaranteed availability.
          </p>
          {errors.preferredTime && (
            <p
              id="preferredTime-error"
              role="alert"
              className="mt-1 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredTime.message}</span>
            </p>
          )}
        </div>

        {/* Project Requirements */}
        <div className="sm:col-span-2">
          <label
            htmlFor="requirements"
            className="block text-sm font-semibold text-[#0B1220]"
          >
            Project Requirements / Message{" "}
            <span className="text-[#DC2626]">*</span>
          </label>
          <textarea
            id="requirements"
            rows={5}
            placeholder="Briefly describe what you are looking to build, key challenges, or goals..."
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={
              errors.requirements ? "requirements-error" : undefined
            }
            {...register("requirements")}
            className={cn(
              "mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#2878E5]/20",
              errors.requirements ? "border-red-500" : "border-[#CBD5E1]"
            )}
          />
          {errors.requirements && (
            <p
              id="requirements-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.requirements.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#64748B]">
          By submitting, you agree to our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-[#2878E5] hover:underline"
          >
            Privacy Policy
          </Link>
          . Our team will contact you to confirm your appointment.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2878E5] px-7 py-3 text-base font-semibold text-white shadow-md shadow-[#2878E5]/25 transition-all hover:bg-[#1E66CC] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Consultation Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
