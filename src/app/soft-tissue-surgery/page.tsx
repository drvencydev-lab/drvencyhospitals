import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "soft-tissue-surgery";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function SoftTissueSurgeryPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
