import { OfferView, offerMetadata } from "@/components/offer/offer-view";

const SLUG = "ai-front-desk";

export const metadata = offerMetadata(SLUG);

export default function Page() {
  return <OfferView slug={SLUG} />;
}
