import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/site/PageHero";

export default function NotFound() {
  return (
    <PageHero formation="ai" title="This page isn’t here." lead="It may have moved, or the address may have a typo.">
      <ButtonLink href="/">Go to the homepage</ButtonLink>
      <ButtonLink href="/services" variant="outline">See our services</ButtonLink>
    </PageHero>
  );
}
