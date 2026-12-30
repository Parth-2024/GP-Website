import type { Metadata } from "next";
import Link from "next/link";
import { SolidSection } from "@/components/ui/Section";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${SITE.name} handles information sent through this website.`,
  alternates: { canonical: "/privacy-policy" },
};

const PARTS = [
  {
    title: "Information we collect",
    body: "When you request a consultation, we collect what you enter in the form: your full name, email address, the service you are interested in, your preferred date and time window, your project requirements and, if you choose to give them, your company name and phone number.",
  },
  {
    title: "How we use it",
    body: "We use these details only to review your request, send you an automatic acknowledgement and follow up about your consultation. We do not sell, rent or pass your contact details to third-party marketers.",
  },
  {
    title: "How it is sent",
    body: "Requests are checked on our server, protected by rate limiting and spam checks, and delivered over HTTPS through our email provider so that our team can respond.",
  },
];

export default function PrivacyPage() {
  return (
    <SolidSection className="min-h-svh pt-36! md:pt-44!">
      <div className="wrap max-w-4xl">
        <h1 className="title">Privacy policy</h1>
        {PARTS.map((part) => (
          <section key={part.title} className="mt-10">
            <h2 className="text-2xl">{part.title}</h2>
            <p className="mt-3 max-w-[68ch]">{part.body}</p>
          </section>
        ))}
        <section className="mt-10">
          <h2 className="text-2xl">Changing or removing your details</h2>
          <p className="mt-3 max-w-[68ch]">
            To update or remove something you have sent us, use the details on our <Link className="underlined text-accent" href="/contact">contact page</Link>.
          </p>
        </section>
      </div>
    </SolidSection>
  );
}
