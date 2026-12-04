import { offerBySlug } from "@/lib/offers";
import { caseStudyOg, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Work with Krimsols";

export default function Image() {
  const o = offerBySlug("ai-front-desk")!;
  return caseStudyOg({ name: o.name, title: o.ogTitle, tag: o.ogTag, label: "Work with Krimsols", byline: "Krimsols · amarabdurrehman.me" });
}
