import { ArrowDownToLine, ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { experience, profile } from "@/lib/content";
import { offerPath, offers } from "@/lib/offers";
import { AskButton } from "./chat/ask-amar";
import { CopyEmailButton, CopyEmailInline } from "./copy-email";
import { Reveal } from "./motion";
import { SectionHeader } from "./section-header";
import { TestFitButton } from "./test-fit-button";

export function Experience() {
  return (
    <section id="experience" className="section-y scroll-mt-24 border-t border-line bg-bg-alt">
      <div className="container-apple">
        <SectionHeader
          id="experience"
          meta="2023 — now"
          title={
            <>
              Shipping for clients <span className="text-muted">while finishing a CS degree.</span>
            </>
          }
        />
        <ol className="border-t border-line">
          {experience.map((e, i) => (
            <li key={e.role + e.org} className="border-b border-line">
              <Reveal delay={i * 0.04} className="grid gap-2 py-7 md:grid-cols-[11rem_1fr_1.4fr] md:gap-8">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted tabular-nums md:pt-1.5">{e.period}</p>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{e.role}</h3>
                  <p className="mt-0.5 text-[15px] font-medium text-accent-text">{e.org}</p>
                </div>
                <p className="max-w-xl text-[15px] leading-relaxed text-muted md:pt-1">{e.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const LINKS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}?subject=Role%20for%20Amar` },
  { label: "LinkedIn", value: "in/amarabdurrehman", href: profile.linkedin },
  { label: "GitHub", value: "amarabdulrehman", href: profile.github },
  { label: "Based", value: profile.location },
];

export function Contact() {
  return (
    <section id="contact" className="section-y scroll-mt-24 border-t border-line">
      <div className="container-apple">
        <SectionHeader id="contact" meta="Remote · full-time or contract" title="Hiring a remote engineer?" summary="Send me the role and I’ll send back the projects and code that fit it. Available now for remote roles, full-time or contract, and open to US, UK and EU hours." />

        <Reveal className="bezel">
          <div className="bezel-core relative isolate grid overflow-hidden md:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
            <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(80%_80%_at_0%_100%,#000,transparent)]" />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -left-20 -z-10 size-[420px] rounded-full opacity-60"
              style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), transparent)" }}
            />
            <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
              <p className="text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[34px]">
                Let’s talk about <span className="text-accent">what you’re building.</span>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                  <CopyEmailButton className="max-w-full" />
                  <AskButton className="ai-glow rounded-full [--glow-opacity:0.45]">
                    <span className="btn-secondary bg-card hover:bg-bg-alt">
                      <Sparkles className="size-4 text-accent" /> Ask my AI
                    </span>
                  </AskButton>
              </div>
            </div>

            <dl className="border-t border-line md:border-l md:border-t-0">
              {LINKS.map((l) => (
                <div key={l.label} className="flex items-center justify-between gap-4 border-b border-line px-6 py-5 last:border-b-0 sm:px-10">
                  <dt className="eyebrow">{l.label}</dt>
                  <dd className="min-w-0 truncate text-right text-[15px] font-medium">
                    {l.href ? (
                      <a
                        href={l.href}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 hover:text-accent-text"
                      >
                        {l.value}
                        <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text" />
                      </a>
                    ) : (
                      l.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10 font-mono text-[12px] text-muted">
      <div className="container-apple grid gap-6">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <p className="text-center md:text-left">
            © 2026 {profile.name}
            <span className="mt-1 block text-muted/80">{profile.timezone}</span>
          </p>
          <TestFitButton className="rounded-full bg-accent px-4 py-2 text-[12px] uppercase tracking-[0.08em] text-accent-fg transition-colors duration-150 ease-out hover:bg-accent-hover" />
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-line pt-6 uppercase tracking-[0.08em] md:justify-start"
        >
          <CopyEmailInline />
          <a href={profile.cv} download className="inline-flex items-center gap-1 hover:text-fg">
            <ArrowDownToLine className="size-3" /> Download CV
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-fg">
            LinkedIn <ArrowUpRight className="size-3" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-fg">
            GitHub <ArrowUpRight className="size-3" />
          </a>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="text-muted/70">Work with Krimsols:</span>
            {offers.map((o) => (
              <Link key={o.slug} href={offerPath(o.slug)} className="hover:text-fg">
                {o.slug === "ai-front-desk" ? "AI front desk" : o.slug === "mvp" ? "MVPs" : "White-label"}
              </Link>
            ))}
          </span>
          <a href="#top" className="inline-flex items-center gap-1 hover:text-fg md:ml-auto">
            Back to top <ArrowUp className="size-3" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
