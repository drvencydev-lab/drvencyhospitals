import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "diagnostic-services";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function DiagnosticServicesPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
