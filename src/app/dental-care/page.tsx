import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "dental-care";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function DentalCarePage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
