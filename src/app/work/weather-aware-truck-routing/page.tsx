import { CaseStudyView, caseStudyMetadata } from "@/components/case-study-view";

const SLUG = "weather-aware-truck-routing";

export const metadata = caseStudyMetadata(SLUG);

export default function Page() {
  return <CaseStudyView slug={SLUG} />;
}
