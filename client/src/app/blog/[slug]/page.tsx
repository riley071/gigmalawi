import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";

const ARTICLES: Record<
  string,
  {
    category: string;
    title: string;
    author: string;
    date: string;
    readTime: string;
    intro: string;
    sections: Array<{ heading: string; body: string }>;
  }
> = {
  "how-to-win-more-freelance-clients-in-malawi": {
    category: "Freelancer Tips",
    title: "How to win more clients as a freelancer in Malawi",
    author: "Tionge Nkosi",
    date: "April 2, 2026",
    readTime: "7 min read",
    intro:
      "Standing out is not about being the loudest profile. It is about making the right client feel understood before the first call.",
    sections: [
      {
        heading: "Lead with a clear outcome",
        body: "Replace a list of tools with the result you create. A client is more likely to respond to a promise of a faster storefront or cleaner reporting than a catalogue of software names.",
      },
      {
        heading: "Build trust before the proposal",
        body: "Keep your profile specific, add two strong portfolio examples, and show how you communicate. Verified details and a thoughtful introduction reduce the risk clients feel when hiring remotely.",
      },
      {
        heading: "Follow up with useful context",
        body: "A short follow-up should add something useful: a question about the brief, a relevant example, or a practical first step. That is more memorable than asking whether the client has decided.",
      },
    ],
  },
  "escrow-payments-explained": {
    category: "Platform Guide",
    title: "How escrow payments protect you on GigMalawi",
    author: "Fyness Tembo",
    date: "March 28, 2026",
    readTime: "5 min read",
    intro:
      "Clear payment milestones help both sides focus on the work instead of uncertainty.",
    sections: [
      {
        heading: "Agree on the milestone",
        body: "Before work starts, confirm the deliverable, timeline, and amount. Written expectations make review and approval fair for everyone.",
      },
      {
        heading: "Keep the conversation on-platform",
        body: "Use project messages to keep decisions visible. A shared record protects the client and freelancer when details change.",
      },
    ],
  },
  "writing-a-winning-proposal": {
    category: "Freelancer Tips",
    title: "The anatomy of a winning project proposal",
    author: "Amara Mwale",
    date: "March 20, 2026",
    readTime: "9 min read",
    intro:
      "The best proposals make a client's decision easier by connecting your experience directly to their outcome.",
    sections: [
      {
        heading: "Open with their problem",
        body: "Reflect the brief in your own words, then explain the first result you would deliver. Specificity signals that you have read the project carefully.",
      },
      {
        heading: "Show relevant proof",
        body: "Choose one or two examples that match the work. Explain what changed because of your contribution, not only what you built.",
      },
    ],
  },
  "hiring-first-freelancer-malawi": {
    category: "Client Guide",
    title: "A first-time client's guide to hiring on GigMalawi",
    author: "Kondwani Phiri",
    date: "March 12, 2026",
    readTime: "6 min read",
    intro:
      "Hiring well starts with a clear brief, a fair process, and a shared definition of done.",
    sections: [
      {
        heading: "Write the brief around the outcome",
        body: "Describe the business result, key constraints, and what success looks like. The right freelancer can then recommend the best approach.",
      },
      {
        heading: "Compare proposals thoughtfully",
        body: "Look beyond the lowest bid. Consider relevant proof, communication quality, timeline realism, and how well each person understood the brief.",
      },
    ],
  },
  "setting-your-hourly-rate": {
    category: "Freelancer Tips",
    title: "How to set your hourly rate and get paid what you are worth",
    author: "Dalitso Banda",
    date: "March 5, 2026",
    readTime: "8 min read",
    intro:
      "A good rate reflects your skill, the value of the outcome, and the time required to deliver consistently.",
    sections: [
      {
        heading: "Start with your sustainable number",
        body: "Account for the hours you can actually bill, your tools, and the time spent finding work. This gives you a floor that protects your business.",
      },
      {
        heading: "Use scope to explain the rate",
        body: "When a client understands the work behind the number, price becomes part of a professional conversation instead of a guess.",
      },
    ],
  },
  "top-skills-in-demand-2026": {
    category: "Market Insights",
    title: "The 10 most in-demand skills on GigMalawi in 2026",
    author: "Pemphero Chirwa",
    date: "February 25, 2026",
    readTime: "4 min read",
    intro:
      "The strongest opportunities sit where practical business needs meet reliable digital skills.",
    sections: [
      {
        heading: "Demand follows business outcomes",
        body: "Businesses are investing in websites, marketing, data systems, and content that help them reach customers and operate more efficiently.",
      },
      {
        heading: "Keep learning close to the market",
        body: "Track the language in job posts, update your portfolio with useful examples, and build depth in the skills clients repeatedly request.",
      },
    ],
  },
};

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) notFound();
  return (
    <SiteLayout>
      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/blog" className="text-sm font-semibold text-red-700">
          ← Back to blog
        </Link>
        <p className="mt-12 text-xs font-bold uppercase tracking-[0.16em] text-red-700">
          {article.category}
        </p>
        <h1
          className="mt-4 text-4xl md:text-6xl font-black leading-tight tracking-tight"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {article.title}
        </h1>
        <p className="mt-5 text-sm text-stone-400">
          {article.author} · {article.date} · {article.readTime}
        </p>
        <p className="mt-10 text-xl leading-relaxed text-stone-600">
          {article.intro}
        </p>
        <div className="mt-12 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-8 text-stone-600">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </SiteLayout>
  );
}
