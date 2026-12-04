/**
 * Renders a "Work with Krimsols" offer page from lib/offers.ts. Built from the same pieces as the
 * case studies (header, fact row, chapters, blocks) so the two read as one site.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChatProvider } from "../chat/chat-context";
import { Block, CaseHeader, Chapter, ChapterIndex, FactRow, Rich } from "../case-study";
import { RoleFitDrawer } from "../role-fit-drawer";
import { Footer } from "../sections";
import { OfferActions, OfferPageView } from "./offer-actions";
import { profile } from "@/lib/content";
import { offerBySlug, offerPath, offers, type OfferSlug } from "@/lib/offers";

export function offerMetadata(slug: OfferSlug): Metadata {
  const o = offerBySlug(slug)!;
  const title = `${o.name} | Krimsols · ${profile.name}`;
  const path = offerPath(o.slug);
  return {
    title,
    description: o.description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: `${profile.site}${path}`, title, description: o.description },
    twitter: { card: "summary_large_image" },
  };
}

const CHAPTERS = [
  { id: "build", label: "What we build" },
  { id: "proof", label: "Proof" },
  { id: "how", label: "How we work" },
] as const;

function ProofLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-arrow">
      {label} <ArrowUpRight className="size-3.5" />
    </a>
  ) : (
    <Link href={href} className="link-arrow">
      {label} <ArrowRight className="size-3.5" />
    </Link>
  );
}

export function OfferView({ slug }: { slug: OfferSlug }) {
  const o = offerBySlug(slug);
  if (!o) throw new Error(`Unknown offer: ${slug}`);

  const cut = o.title.lastIndexOf("|");
  const [lead, accent] = cut >= 0 ? [o.title.slice(0, cut), o.title.slice(cut + 1)] : [o.title, ""];
  const others = offers.filter((x) => x.slug !== o.slug);

  return (
    <ChatProvider>
      <OfferPageView slug={o.slug} />
      <CaseHeader back="/" label="Work with Krimsols" />
      <main id="main">
        <article className="container-apple pt-16 pb-24 sm:pt-24">
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
            <span className="text-accent-text">Work with Krimsols</span> · {o.kicker}
          </p>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] font-[650] leading-[1.04] tracking-[-0.045em] text-balance">
            {lead}
            {accent && <span className="text-accent">{accent}</span>}
          </h1>
          <p className="lede mt-6 max-w-2xl text-pretty">{o.lede}</p>

          <FactRow facts={o.facts} />

          <OfferActions slug={o.slug} ask={o.ask} className="mt-8" />

          <ChapterIndex chapters={CHAPTERS} />

          <div className="mt-14">
            <Chapter n={1} id="build" label={CHAPTERS[0].label} title={o.build.title}>
              <Block block={{ kind: "grid", items: o.build.items }} />
            </Chapter>

            <Chapter n={2} id="proof" label={CHAPTERS[1].label} title={o.proof.title}>
              {o.proof.paragraphs.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
              {o.proof.block && <Block block={o.proof.block} />}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {o.proof.links.map((l) => (
                  <ProofLink key={l.href} href={l.href} label={l.label} />
                ))}
              </div>
            </Chapter>

            <Chapter n={3} id="how" label={CHAPTERS[2].label} title={o.steps.title}>
              <Block block={{ kind: "pipeline", steps: o.steps.items }} />
            </Chapter>
          </div>

          <div className="bezel mt-6">
            <div className="bezel-core flex flex-col gap-8 p-8 sm:p-12 md:flex-row md:items-end md:justify-between">
              <div className="max-w-md">
                <p className="text-[26px] font-semibold leading-tight tracking-[-0.03em]">
                  Work with Krimsols. <span className="text-accent">Let’s talk.</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{o.cta}</p>
              </div>
              <OfferActions slug={o.slug} ask={o.ask} />
            </div>
          </div>

          <nav aria-label="Other ways to work with Krimsols" className="mt-20 border-t border-line pt-10">
            <p className="eyebrow">Other ways to work with us</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {others.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={offerPath(x.slug)}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/50"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{x.kicker.split(" · ")[0]}</span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[17px] font-semibold tracking-[-0.02em]">
                      {x.name} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
      <RoleFitDrawer />
    </ChatProvider>
  );
}
