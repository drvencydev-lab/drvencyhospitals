import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "ultrasound-scanning";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function UltrasoundScanningPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
