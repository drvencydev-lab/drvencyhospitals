import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "veterinary-surgery";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function VeterinarySurgeryPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
