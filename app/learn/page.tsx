import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn SEO for Trades Businesses | RankinSEO",
  description:
    "Plain-English SEO guides for roofers, plumbers, HVAC, solar and other trades businesses: technical basics, links, local SEO, costs and AI.",
  alternates: { canonical: "https://rankinseo.xyz/learn/" },
  openGraph: {
    title: "Learn SEO for Trades Businesses | RankinSEO",
    description:
      "28 free plain-English SEO guides for roofers, plumbers, HVAC, solar and electrical businesses.",
    url: "https://rankinseo.xyz/learn/",
    siteName: "RankinSEO",
    type: "website",
    images: [
      {
        url: "https://rankinseo.xyz/learn-og.png",
        width: 1200,
        height: 630,
        alt: "Learn SEO for Trades Businesses: 28 free guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn SEO for Trades Businesses | RankinSEO",
    description:
      "28 free plain-English SEO guides for roofers, plumbers, HVAC, solar and electrical businesses.",
    images: ["https://rankinseo.xyz/learn-og.png"],
  },
};

type Item = { slug: string; title: string };
type Group = { id: string; heading: string; blurb: string; items: Item[] };

const groups: Group[] = [
  {
    id: "technical-basics",
    heading: "Technical SEO basics",
    blurb:
      "The behind-the-scenes things that decide whether Google can find, read and trust your website.",
    items: [
      { slug: "core-web-vitals-explained", title: "Core Web Vitals explained" },
      { slug: "difference-between-http-and-https", title: "The difference between HTTP and HTTPS" },
      { slug: "what-is-a-canonical-tag", title: "What is a canonical tag?" },
      { slug: "what-is-an-xml-sitemap", title: "What is an XML sitemap?" },
      { slug: "what-is-schema-markup-structured-data", title: "What is schema markup (structured data)?" },
    ],
  },
  {
    id: "links-and-authority",
    heading: "Links and authority",
    blurb:
      "How other websites linking to you affects your rankings, and which links to avoid.",
    items: [
      { slug: "what-is-a-backlink", title: "What is a backlink?" },
      { slug: "what-is-a-toxic-backlink", title: "What is a toxic backlink?" },
      { slug: "domain-authority-vs-domain-rating", title: "Domain authority vs domain rating" },
    ],
  },
  {
    id: "local-seo-by-trade",
    heading: "Local SEO by trade",
    blurb:
      "Practical guides for plumbers, roofers, solar installers and other local service businesses.",
    items: [
      { slug: "local-seo-for-plumbers-the-2026-blueprint-to-dominate-google-maps", title: "Local SEO for plumbers: the 2026 blueprint to dominate Google Maps" },
      { slug: "emergency-plumber-seo-getting-found-when-homeowners-need-you-most", title: "Emergency plumber SEO: getting found when homeowners need you most" },
      { slug: "seo-for-plumbers-in-ohio", title: "SEO for plumbers in Ohio" },
      { slug: "best-roofing-seo-keywords-for-local-map-pack", title: "Best roofing SEO keywords for the local map pack" },
      { slug: "5-seo-mistakes-roofing-companies-make-after-storm-season", title: "5 SEO mistakes roofing companies make after storm season" },
      { slug: "storm-season-seo-damage-specific-searches", title: "Storm season SEO: how to rank for damage-specific searches" },
      { slug: "seo-checklist-for-denver-residential-roofers", title: "SEO checklist for Denver residential roofers" },
      { slug: "how-local-seo-cuts-cost-per-roofing-lead", title: "How local SEO can cut your cost per roofing lead in half" },
      { slug: "seo-issues-for-local-solar-installers", title: "SEO issues for local solar installers" },
      { slug: "painting-contractor-seo-standing-out-in-a-crowded-local-market", title: "Painting contractor SEO: standing out in a crowded local market" },
      { slug: "pest-control-seo-winning-the-panic-search-before-your-competitor-does", title: "Pest control SEO: winning the panic search before your competitor does" },
      { slug: "landscaping-seo-how-local-companies-get-found-before-the-season-starts", title: "Landscaping SEO: how local companies get found before the season starts" },
    ],
  },
  {
    id: "costs-and-choices",
    heading: "Costs and choosing an approach",
    blurb:
      "What SEO costs, and how it compares with ads and agencies, so you can decide where your money goes.",
    items: [
      { slug: "how-much-should-a-local-hvac-company-spend-on-seo-per-month-in-2026", title: "How much should a local HVAC company spend on SEO per month in 2026?" },
      { slug: "local-seo-vs-google-lsa-for-hvac-contractors-which-drives-lower-cost-per-lead", title: "Local SEO vs Google LSA for HVAC contractors: which drives lower cost per lead?" },
      { slug: "organic-seo-vs-pay-per-click-which-is-better-for-residential-solar-installers", title: "Organic SEO vs pay-per-click: which is better for residential solar installers?" },
      { slug: "seo-agency-retainer-vs-automated-seo-software-for-roofing-companies", title: "SEO agency retainer vs automated SEO software for roofing companies" },
    ],
  },
  {
    id: "ai-and-automation",
    heading: "AI and automation",
    blurb:
      "Using AI and automation for SEO, and where it helps and where it does not.",
    items: [
      { slug: "seo-through-ai-in-2026", title: "SEO through AI in 2026" },
      { slug: "chatgpt-vs-claude-vs-gemini-which-llm-is-best-for-automating-local-trades-seo", title: "ChatGPT vs Claude vs Gemini: which LLM is best for automating local trades SEO?" },
      { slug: "programmatic-seo-for-home-services-how-to-build-50-location-pages-in-one-afternoon", title: "Programmatic SEO for home services: how to build 50 location pages in one afternoon" },
      { slug: "programmatic-seo-tools-for-local-businesses", title: "Programmatic SEO tools for local businesses" },
    ],
  },
];

export default function LearnPage() {
  return (
    <main className="bg-paper text-ink">
      <div className="mx-auto max-w-5xl px-4 pb-20 pt-28">
        <header className="mb-12">
          <h1 className="text-4xl font-semibold tracking-tight">
            Learn SEO for trades businesses
          </h1>
          <p className="mt-4 max-w-2xl text-lg opacity-80">
            Plain-English guides for roofers, plumbers, HVAC, solar and other
            local service businesses. Start with the basics, then move on to
            local SEO and costs.
          </p>
        </header>

        {groups.map((group) => (
          <section key={group.id} id={group.id} className="mb-12">
            <h2 className="text-2xl font-semibold">{group.heading}</h2>
            <p className="mt-2 max-w-2xl opacity-80">{group.blurb}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}/`}
                    className="block rounded-xl border border-line bg-surface p-4 font-medium hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-xl font-semibold">Free tools</h2>
          <p className="mt-2 opacity-80">
            Check your own site with the free{" "}
            <Link href="/audit/" className="underline">
              SEO audit
            </Link>{" "}
            or try the{" "}
            <Link href="/tools/" className="underline">
              trade calculators and tools
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}