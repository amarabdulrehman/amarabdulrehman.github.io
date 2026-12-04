"use client";

import { Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useChat } from "../chat/chat-context";
import { CopyEmailButton } from "../copy-email";
import { trackEvent } from "../site-analytics";
import type { OfferSlug } from "@/lib/offers";
import { cn } from "@/lib/utils";

/** Tags the view with the offer, so each outreach page's visits show up separately in Vercel Analytics. */
export function OfferPageView({ slug }: { slug: OfferSlug }) {
  useEffect(() => {
    trackEvent("Offer page view", { offer: slug });
  }, [slug]);
  return null;
}

/** The one call to action: copy the email, or open Ask Amar with this offer's question typed in. */
export function OfferActions({ slug, ask, className }: { slug: OfferSlug; ask: string; className?: string }) {
  const { openAsk } = useChat();
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <CopyEmailButton className="max-w-full" />
      <button
        type="button"
        onClick={() => {
          trackEvent("Offer ask", { offer: slug });
          openAsk(ask);
        }}
        className="btn-secondary"
      >
        <Sparkles className="size-4" /> Ask Amar about this
      </button>
    </div>
  );
}
