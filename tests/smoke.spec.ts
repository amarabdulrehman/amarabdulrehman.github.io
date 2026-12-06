import { expect, test } from "@playwright/test";
import { caseStudies } from "../src/lib/case-studies";
import { ordersPerDay, testimonials } from "../src/lib/content";
import { buildSystemPrompt } from "../src/lib/knowledge";
import { offerPath, offers } from "../src/lib/offers";
import { matchRole, PRESETS } from "../src/lib/match";

test("home page renders the hero and every nav section", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  for (const id of ["toffeeos", "work", "hackathons", "client-sites", "experience", "stack", "contact"]) {
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("no static orders-per-day figure: per-day numbers only come live from the pulse API", async ({ page }) => {
  expect(ordersPerDay.value).toBeNull();
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText("orders a day");
});

for (const o of offers) {
  test(`offer page ${offerPath(o.slug)} renders, links its proof and pre-fills Ask Amar`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(offerPath(o.slug));
    await expect(page.locator("h1")).toContainText(o.title.split("|")[0].trim());
    for (const id of ["build", "proof", "how"]) await expect(page.locator(`section#${id}`)).toHaveCount(1);
    // proof links to the full case study (or the live site / client sites)
    for (const l of o.proof.links) await expect(page.locator(`section#proof a[href="${l.href}"]`)).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", o.description);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new RegExp(`/hire/${o.slug}/opengraph-image`));

    // Krimsols voice and no commercial promises
    const main = await page.locator("main").innerText();
    expect(main).not.toMatch(/\bteam\b/i);
    expect(main).not.toMatch(/\b(price|pricing|rates?|per hour|hourly|start date|available from)\b|\$\d|PKR|\bRs\.?\s?\d/i);

    // "Ask Amar about this" opens the drawer with the offer's question typed in
    await page.getByRole("button", { name: "Ask Amar about this" }).first().click();
    await expect(page.locator("#ask-input")).toHaveValue(o.ask);
    expect(errors).toEqual([]);
  });

  test(`offer share image ${offerPath(o.slug)}/opengraph-image`, async ({ request }) => {
    const res = await request.get(`${offerPath(o.slug)}/opengraph-image`);
    expect(res.ok()).toBeTruthy();
    expect(res.headers()["content-type"]).toContain("image/png");
  });
}

test("offers are in the sitemap", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const o of offers) expect(xml).toContain(offerPath(o.slug));
});

test("testimonials section only shows when there are real quotes", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("section#kind-words")).toHaveCount(testimonials.length ? 1 : 0);
});

test("homepage cards link to their case studies", async ({ page }) => {
  await page.goto("/");
  for (const cs of caseStudies) {
    await expect(page.locator(`#${cs.section ?? "hackathons"} a[href="/work/${cs.slug}"]`)).toHaveCount(1);
  }
});

for (const path of ["/work/toffeeos", ...caseStudies.map((c) => `/work/${c.slug}`)]) {
  test(`case study ${path} renders with chapters and its own share image`, async ({ page, request }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.locator("main section[id]").count()).toBeGreaterThanOrEqual(4);
    await expect(page.getByRole("navigation", { name: "More case studies" })).toBeVisible();

    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(og).toContain(`${path}/opengraph-image`);
    const img = await request.get(new URL(og!).pathname + (new URL(og!).search ?? ""));
    expect(img.status()).toBe(200);
    expect(img.headers()["content-type"]).toContain("image/png");
  });
}

test("unknown case study is a 404", async ({ request }) => {
  expect((await request.get("/work/does-not-exist")).status()).toBe(404);
});

test("sitemap lists every case study", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const cs of caseStudies) expect(xml).toContain(`/work/${cs.slug}`);
});

test("public pulse always answers with an order figure", async ({ request }) => {
  const res = await request.get("/api/public-pulse");
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(typeof body.orders).toBe("string");
  expect(["live", "static"]).toContain(body.source);
});

test("lead endpoint rejects junk without sending anything", async ({ request }) => {
  const res = await request.post("/api/lead", { data: { lead: { name: "", email: "nope" } } });
  expect([400, 422, 429, 503]).toContain(res.status());
});

// Every page a visitor can land on, including the 15-second recruiter view.
const PAGES = ["/", "/?view=15s", "/work/toffeeos", ...caseStudies.map((c) => `/work/${c.slug}`), ...offers.map((o) => offerPath(o.slug))];

async function pageText(page: import("@playwright/test").Page, path: string) {
  await page.goto(path);
  if (path.includes("view=15s")) await expect(page.getByText("15-second briefing")).toBeVisible();
  return (await page.locator("body").innerText()) + " " + (await page.content());
}

/** "80+" on its own (not "180+ listings"). */
const STALE_ORDERS = /(?<!\d)80\+/;

for (const path of PAGES) {
  test(`${path}: no "80+" orders claim (the live feed quotes the 30-day avg, e.g. 79)`, async ({ page }) => {
    expect(await pageText(page, path)).not.toMatch(STALE_ORDERS);
  });

  test(`${path}: one availability claim (full-time or contract, US/UK/EU hours)`, async ({ page }) => {
    const text = await pageText(page, path);
    expect(text).not.toContain("4+ hrs");
    expect(text).not.toContain("US East");
    expect(text).not.toContain("30–40");
    expect(text).not.toContain("about 4 hours");
  });

  test(`${path}: never says "paying client"`, async ({ page }) => {
    expect((await pageText(page, path)).toLowerCase()).not.toContain("paying client");
  });

  test(`${path}: no offline or "two cafés run on it every day" claims`, async ({ page }) => {
    const text = await pageText(page, path);
    expect(text).not.toMatch(/offline-first|works offline|while offline|keeps selling|internet drops|cut internet/i);
    expect(text).not.toMatch(/two caf[ée]s run|2 caf[ée]s live|live caf[ée]s|every day/i);
    expect(text).not.toContain("orders a day");
  });
}

test('chatbot facts: no "80+", no "paying client", never "solo"', () => {
  const prompt = buildSystemPrompt();
  expect(prompt).not.toMatch(STALE_ORDERS);
  expect(prompt.toLowerCase()).not.toContain("paying client");
  expect(prompt).not.toContain("orders a day");
  expect(prompt).not.toMatch(/offline-first|works offline|while offline/i);
  for (const o of offers) expect(prompt).toContain(`https://amarabdurrehman.me${offerPath(o.slug)}`);
  expect(prompt).toContain("It's built and tested, not yet deployed to a client.");
  expect(prompt).toContain("Never say he built anything solo or by himself");
});

test("Role-Fit Matcher counts unused tools and leads AI JDs with agent work", () => {
  const r = matchRole("Automation engineer: build n8n workflows and LLM agents, sync leads into HubSpot, and ship fast with Cursor.");
  expect(r.gaps).toEqual(["HubSpot"]);
  expect(r.matched).toContain("Cursor");
  expect(r.score).toBeLessThan(100);
  expect(r.top.map((p) => p.key)).toEqual(["leaddesk", "meowmeow"]);
  expect(r.pitch).toContain("Lead Desk");
  expect(r.pitch).toContain("Meow Meow");
  for (const p of r.top) expect(p.why.toLowerCase()).not.toContain("solo");

  const backend = matchRole("Backend in Go and MongoDB, Ruby on Rails, Salesforce integrations, Zapier and Make.com.");
  expect(backend.matched).toEqual(expect.arrayContaining(["Go", "MongoDB", "Zapier", "Make.com"]));
  expect(backend.gaps).toEqual(expect.arrayContaining(["Ruby / Rails", "Salesforce"]));
  expect(matchRole("You'll go live with customers fast using Python.").matched).not.toContain("Go");
  expect(matchRole(PRESETS[0].jd).top[0].key).toBe("toffeeos");

  // a typical full-stack JD: options offered with "or" / "such as" / "(…)" are not gaps
  const fullStack = matchRole(`Full Stack Developer
Requirements:
- Strong JavaScript/TypeScript skills
- Experience with a frontend framework such as React, Vue, or Angular
- Backend experience with Node.js, Python, Ruby on Rails or PHP (Laravel)
- Relational databases like PostgreSQL; REST or GraphQL APIs
- Docker and CI/CD pipelines; Git
- Cloud platforms (AWS, GCP or Azure)`);
  expect(fullStack.matched).toEqual(expect.arrayContaining(["React", "Node.js", "Python", "PostgreSQL", "REST APIs", "Docker", "AWS", "Git"]));
  expect(fullStack.gaps).toEqual([]);
  expect(fullStack.alternatives).toEqual(expect.arrayContaining(["Vue (has React)", "Angular (has React)", "GCP / Azure (has AWS)"]));
  expect(fullStack.score).toBe(100);

  // a tool required on its own (no options offered) is still an honest gap
  const strict = matchRole("We use React and Vue across our apps, with GraphQL.");
  expect(strict.gaps).toEqual(["Vue"]);
  expect(strict.matched).toContain("GraphQL");
});
