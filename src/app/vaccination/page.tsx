import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "vaccination";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function VaccinationPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
