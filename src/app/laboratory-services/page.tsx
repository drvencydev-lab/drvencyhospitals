import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "laboratory-services";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function LaboratoryServicesPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
