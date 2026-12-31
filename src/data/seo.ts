/**
 * Titles and descriptions for search results and link previews, by path (no trailing slash).
 * A page that is not listed uses the title and description it passes to BaseLayout.
 * Google shows roughly 60 characters of a title and 155 of a description.
 */
export const SEO: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Alice Zhou | Product Designer & Design Engineer",
    description:
      "Portfolio of Alice Zhou, a product designer and design engineer. Case studies in AI tools, regulated software and mobile apps.",
  },
  "/about": {
    title: "About Alice Zhou | Product Designer & Design Engineer",
    description:
      "Alice Zhou is a product designer and front-end developer at enLabel Global Services who studied Human Factors Engineering at Tufts University.",
  },
  "/work/ai-chat-interface": {
    title: "enLabel AI Assistant: Product Design Case Study | Alice Zhou",
    description:
      "Two rounds of AI design at enLabel: a marketing-site label generator, then one research-backed chat component for three regulated products.",
  },
  "/work/skiplegal": {
    title: "SkipLegal: AI Immigration Forms UX Case Study | Alice Zhou",
    description:
      "How a team of four designed an AI workspace for immigration forms, and raised user trust from 3.0 to 4.1 out of 5 between testing rounds.",
  },
  "/work/haven": {
    title: "Haven: Anonymous Reporting App Case Study | Alice Zhou",
    description:
      "Haven is a mobile app concept that lets students report incidents anonymously and find help nearby. 1st place, Tufts Spring 2024 Producthon.",
  },
  "/work/eifu-marketing-site": {
    title: "eIFU Marketing Site: B2B Web Design Case Study | Alice Zhou",
    description:
      "Designing the marketing website for eIFU, a cloud platform to manage, publish and distribute regulated product documentation.",
  },
};

/** Structured data for the home page: tells search engines whose site this is */
export const siteJsonLd = (siteUrl: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}#website`, url: siteUrl, name: "Alice Zhou", publisher: { "@id": `${siteUrl}#person` } },
    {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name: "Alice Zhou",
      url: siteUrl,
      jobTitle: "Product Designer & Front-End Developer",
      worksFor: { "@type": "Organization", name: "enLabel Global Services" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Tufts University" },
      sameAs: ["https://www.linkedin.com/in/alzce/", "https://github.com/alzcezhou"],
    },
  ],
});
