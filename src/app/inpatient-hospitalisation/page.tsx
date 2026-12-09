import { ServicePageView } from "@/components/services/ServicePageView";
import {
  generateServiceMetadata,
  loadServicePageData,
} from "@/lib/seo/service-page";

const SLUG = "inpatient-hospitalisation";
export const generateMetadata = () => generateServiceMetadata(SLUG);

export default async function InpatientHospitalisationPage() {
  const data = await loadServicePageData(SLUG);
  return <ServicePageView {...data} />;
}
