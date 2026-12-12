import type { Metadata } from "next";
import { SERVICES_BY_SLUG } from "@/data/services";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const service = SERVICES_BY_SLUG["cloud-custom-software"];

export const metadata: Metadata = {
  title: service.title,
  description: service.heroDescription,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function CloudCustomSoftwarePage() {
  return <ServiceDetailTemplate service={service} />;
}
