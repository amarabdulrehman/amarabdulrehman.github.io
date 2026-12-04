import { OfferView, offerMetadata } from "@/components/offer/offer-view";

const SLUG = "white-label";

export const metadata = offerMetadata(SLUG);

export default function Page() {
  return <OfferView slug={SLUG} />;
}
