import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "blood-tests";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function BloodTestsPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
