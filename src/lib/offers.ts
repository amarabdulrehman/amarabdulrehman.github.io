/**
 * "Work with Krimsols" offer pages, rendered by /hire/<slug>. Each page is written for one
 * reader who arrives from a LinkedIn message and decides in under a minute.
 *
 * Rules for this file (they are also checked by the smoke tests):
 * - Krimsols voice: "we / our". Never the word "team". Amar is the only person named,
 *   except crediting Nabeel Ahmad on Meow Meow.
 * - No prices, rates, start dates or availability promises.
 * - Every number must already be verified elsewhere on the site (content.ts / case-studies.ts).
 */

import type { CaseBlock } from "./case-studies";
import type { Link } from "./content";

export type OfferSlug = "white-label" | "mvp" | "ai-front-desk";

export type Offer = {
  slug: OfferSlug;
  /** short name for nav, palette, sitemap and share cards */
  name: string;
  /** mono line above the h1: who it's for */
  kicker: string;
  /** h1 in the reader's words; the part after "|" is set in the accent colour */
  title: string;
  lede: string;
  /** meta description / share text, written for this reader */
  description: string;
  /** shown on the share card */
  ogTitle: string;
  ogTag: string;
  facts: [string, string][];
  /** 01: what we build for this reader */
  build: { title: string; items: [string, string][] };
  /** 02: the proof, with real numbers and a link to the full case study */
  proof: { title: string; paragraphs: string[]; block?: CaseBlock; links: Link[] };
  /** 03: how we work, 3–4 steps */
  steps: { title: string; items: [string, string][] };
  /** pre-filled into Ask Amar */
  ask: string;
  /** one line for the CTA */
  cta: string;
};

export const offers: Offer[] = [
  {
    slug: "white-label",
    name: "White-label development",
    kicker: "For agencies · White-label development",
    title: "More client work than your developers can take on? |We build it under your brand.",
    lede: "Krimsols builds websites, web apps and automations for agencies, delivered under your name. Your client sees your agency; we stay behind it, with an NDA if you need one.",
    description:
      "White-label development for web, marketing and design agencies: Next.js and React sites, custom web apps and n8n AI automations, built by Krimsols under your brand, NDA available.",
    ogTitle: "Overflow development, delivered under your brand.",
    ogTag: "For agencies · NDA available",
    facts: [
      ["We build", "Next.js & React sites"],
      ["Also", "Web apps · n8n & AI"],
      ["Your brand", "Start to finish"],
      ["NDA", "Available"],
    ],
    build: {
      title: "The projects you’d rather not turn down.",
      items: [
        ["Marketing sites", "Fast Next.js and React sites from your designs, with forms, CMS content and analytics wired in."],
        ["Custom web apps", "Client portals, dashboards and booking or ordering systems on Next.js, TypeScript and PostgreSQL."],
        ["AI & automations", "n8n workflows that reply to enquiries, score leads and log everything to Google Sheets and Gmail."],
        ["Under your name", "Your brand on the staging link, the handover and the docs. Nothing points back to us."],
      ],
    },
    proof: {
      title: "Built for real businesses, not just portfolios.",
      paragraphs: [
        "Since 2024 we’ve built websites and software for **20+ clients**: cafés, bakeries, real estate, barbershops and more.",
        "**spillpk.com** is one of them: a scroll-driven brand site for SPILL, a specialty coffee shop in Bahawalpur, with a QR scan-to-join loyalty card wired into **ToffeeOS**, the restaurant system Amar built that’s used at SPILL and Loom.",
      ],
      block: {
        kind: "stats",
        items: [
          ["20+", "clients since 2024"],
          ["~5,000", "real orders on ToffeeOS"],
          ["561", "tests per ToffeeOS release"],
        ],
      },
      links: [
        { label: "spillpk.com", href: "https://spillpk.com/" },
        { label: "Client sites", href: "/#client-sites" },
        { label: "ToffeeOS case study", href: "/work/toffeeos" },
      ],
    },
    steps: {
      title: "Four steps, and your client only ever sees you.",
      items: [
        ["Brief", "Send the brief, designs and anything the client has shared. We ask about anything unclear before we quote."],
        ["Fixed-scope quote", "A written quote for that scope: what’s included and what isn’t, so there are no surprises."],
        ["Build on staging", "We build on a private staging link you can review and share with your client as it comes together."],
        ["Handover", "Code, deployment and docs handed over under your brand, ready for you to present."],
      ],
    },
    ask: "Can Krimsols build white-label projects for my agency? How does it work?",
    cta: "Have a project you’d rather not turn down? Send the brief.",
  },
  {
    slug: "mvp",
    name: "MVP development",
    kicker: "For founders · MVP development",
    title: "You have the idea. |We’ll build the first version real users can try.",
    lede: "We build your MVP end to end in Next.js, TypeScript and PostgreSQL, deployed on Vercel, with automated tests from the first release and AI features where they actually help.",
    description:
      "MVP development for early-stage founders: built end to end in Next.js, TypeScript and PostgreSQL on Vercel, with automated tests from day one. By Krimsols, who built ToffeeOS from scratch.",
    ogTitle: "Your first version, built end to end and tested from day one.",
    ogTag: "For founders · Next.js · PostgreSQL",
    facts: [
      ["Stack", "Next.js · TypeScript"],
      ["Data", "PostgreSQL"],
      ["Hosting", "Vercel"],
      ["Tests", "From day one"],
    ],
    build: {
      title: "Everything a first version needs, and nothing it doesn’t.",
      items: [
        ["Product, end to end", "Sign-up, the core workflow, admin screens and the database behind them, in one Next.js codebase."],
        ["Built to grow", "TypeScript and PostgreSQL, multi-tenant when your customers are businesses, so version two isn’t a rewrite."],
        ["Tested from day one", "Playwright end-to-end and unit tests on the flows that matter, run before every release."],
        ["AI where it helps", "LLM features such as drafting, extraction or triage, checked by code before anything reaches a user."],
      ],
    },
    proof: {
      title: "We’ve taken a product from a blank repo to real orders.",
      paragraphs: [
        "**ToffeeOS** is a multi-tenant restaurant platform Amar built from scratch and still maintains: POS, kitchen display, inventory, delivery riders, QR table ordering and reports. It’s used at **SPILL and Loom, two cafés in Bahawalpur**.",
        "It has processed **~5,000 real orders and ~4,500 payments**. **333 Playwright end-to-end and 228 Vitest unit tests** run before every release, and they caught a Prisma transaction timeout before it reached production.",
      ],
      block: {
        kind: "stats",
        items: [
          ["~5,000", "real orders"],
          ["~4,500", "real payments"],
          ["561", "tests per release"],
        ],
      },
      links: [
        { label: "ToffeeOS case study", href: "/work/toffeeos" },
        { label: "toffeeos.com", href: "https://toffeeos.com/" },
      ],
    },
    steps: {
      title: "From idea to launch in four steps.",
      items: [
        ["Scope", "We turn the idea into the smallest version worth putting in front of users, and agree it in writing."],
        ["Build", "You follow along on a live staging link: working software you can click, not slides."],
        ["Test", "Automated tests grow with every feature, so new work doesn’t break what already works."],
        ["Launch", "Deployed on Vercel under your accounts, with the code and docs handed over to you."],
      ],
    },
    ask: "Can Krimsols build an MVP for my startup? What would you need from me?",
    cta: "Tell us what you want to build. We’ll tell you what the first version should be.",
  },
  {
    slug: "ai-front-desk",
    name: "AI front desk",
    kicker: "For service businesses · AI front desk",
    title: "Enquiries come in while you’re busy. |They shouldn’t wait for a reply.",
    lede: "We build n8n and AI workflows that answer new enquiries in seconds in the customer’s language, book appointments with deposits and reminders, and alert you to the leads worth calling, with everything logged to Google Sheets and Gmail.",
    description:
      "An AI front desk for clinics, real estate, home services and ecommerce: instant enquiry replies in the customer’s language, bookings with deposits and reminders, lead scoring and owner alerts. Built in n8n by Krimsols.",
    ogTitle: "Every enquiry answered, even when you’re with a customer.",
    ogTag: "For clinics · real estate · home services",
    facts: [
      ["For", "Clinics · real estate · services"],
      ["Built in", "n8n · Gemini"],
      ["Replies in", "English · Roman Urdu · Arabic"],
      ["Logs to", "Google Sheets · Gmail"],
    ],
    build: {
      title: "A front desk that answers while you work.",
      items: [
        ["Instant replies", "Every enquiry answered in seconds, in the language the customer wrote in."],
        ["Bookings that hold", "Free-slot checks, no double-booking, deposits against no-shows, and reminders before the visit."],
        ["Leads worth calling", "Each enquiry scored, with an alert to you when a hot one comes in."],
        ["Everything logged", "Every message, booking and reply recorded in Google Sheets and Gmail, so nothing is lost."],
      ],
    },
    proof: {
      title: "An AI receptionist that placed at AI Agents Arena 2.0.",
      paragraphs: [
        "**Meow Meow AI Front Desk** is an AI receptionist for a vet clinic, built by Amar with **Nabeel Ahmad**. It took **1st Runner-Up at AI Agents Arena 2.0**.",
        "The AI only reads the message. **Plain code books, cancels and reschedules** on Google Calendar, logs to Sheets, takes refundable no-show deposits and hands anything medical to staff. If a write fails, it rolls the calendar back.",
        "We’ve also built **Lead Desk**, an n8n workflow that scores enquiries and replies in English, Roman Urdu or Arabic. It’s built and tested, not yet deployed for a client.",
      ],
      block: {
        kind: "stats",
        items: [
          ["1st", "Runner-Up, AI Agents Arena 2.0"],
          ["100+", "checks run"],
          ["3", "LLM failover tiers"],
        ],
      },
      links: [
        { label: "Meow Meow case study", href: "/work/meow-meow-ai-front-desk" },
        { label: "Demo video", href: "https://youtu.be/TzSrkGklnqM" },
      ],
    },
    steps: {
      title: "Live without changing how you work.",
      items: [
        ["Map", "We look at how enquiries reach you today and what a good reply and booking look like for your business."],
        ["Build", "We build the workflow on your Google Sheets, Gmail and calendar, with your rules in code, not left to the AI."],
        ["Test", "We run it against real-looking messages, including the awkward ones, before a customer ever sees it."],
        ["Go live", "It goes live with logging and owner alerts, so you can see every reply it sends."],
      ],
    },
    ask: "Can Krimsols build an AI front desk for my business? How would it work for us?",
    cta: "Tell us how enquiries reach you today. We’ll show you what we’d automate.",
  },
];

export const offerBySlug = (slug: string) => offers.find((o) => o.slug === slug);
export const offerPath = (slug: OfferSlug) => `/hire/${slug}`;
