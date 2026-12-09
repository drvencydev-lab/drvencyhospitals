import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "pet-grooming";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function PetGroomingPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
