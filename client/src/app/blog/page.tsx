import SiteLayout from "@/components/SiteLayout";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FEATURED = {
  slug: "how-to-win-more-freelance-clients-in-malawi",
  category: "Freelancer Tips",
  title: "How to win more clients as a freelancer in Malawi",
  excerpt:
    "Standing out in a competitive market takes more than just skill. We break down the strategies top-earning GigMalawi freelancers use to consistently land premium projects.",
  author: "Tionge Nkosi",
  date: "April 2, 2026",
  readTime: "7 min read",
};

const POSTS = [
  {
    slug: "escrow-payments-explained",
    category: "Platform Guide",
    title: "How escrow payments protect you on GigMalawi",
    excerpt:
      "A plain-English guide to how our escrow system works and why it's the safest way to handle freelance payments in Malawi.",
    author: "Fyness Tembo",
    date: "March 28, 2026",
    readTime: "5 min read",
  },
  {
    slug: "writing-a-winning-proposal",
    category: "Freelancer Tips",
    title: "The anatomy of a winning project proposal",
    excerpt:
      "Learn the exact structure and language that gets proposals shortlisted — with real examples from successful GigMalawi projects.",
    author: "Amara Mwale",
    date: "March 20, 2026",
    readTime: "9 min read",
  },
  {
    slug: "hiring-first-freelancer-malawi",
    category: "Client Guide",
    title: "A first-time client's guide to hiring on GigMalawi",
    excerpt:
      "From writing your job post to releasing payment — everything a Malawian business owner needs to hire their first freelancer.",
    author: "Kondwani Phiri",
    date: "March 12, 2026",
    readTime: "6 min read",
  },
  {
    slug: "setting-your-hourly-rate",
    category: "Freelancer Tips",
    title:
      "How to set your hourly rate and actually get paid what you're worth",
    excerpt:
      "Pricing your skills is one of the hardest parts of freelancing. Here's a practical framework built around the Malawian market.",
    author: "Dalitso Banda",
    date: "March 5, 2026",
    readTime: "8 min read",
  },
  {
    slug: "top-skills-in-demand-2026",
    category: "Market Insights",
    title: "The 10 most in-demand skills on GigMalawi in 2026",
    excerpt:
      "We analysed thousands of job posts to find out exactly which skills Malawian businesses are hiring for right now.",
    author: "Pemphero Chirwa",
    date: "February 25, 2026",
    readTime: "4 min read",
  },
];

const CATEGORIES = [
  "All",
  "Freelancer Tips",
  "Client Guide",
  "Platform Guide",
  "Market Insights",
];

export default function BlogPage() {
  return (
    <SiteLayout>
      {/* Header */}
      <section className="border-b border-stone-200 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700 mb-4 flex items-center gap-2">
            <span className="w-5 h-px bg-red-700" />
            GigMalawi Blog
          </p>
          <h1
            className="text-[clamp(36px,5vw,60px)] font-black tracking-[-2.5px] leading-[1.05] mb-4"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Insights for Malawi's
            <br />
            freelance community
          </h1>
          <p className="text-[17px] text-stone-500 font-light max-w-xl">
            Guides, tips, and market intelligence for freelancers and clients
            building their future through GigMalawi.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all ${i === 0 ? "bg-red-700 text-white border-red-700" : "bg-white text-stone-600 border-stone-200 hover:border-red-300 hover:text-red-700"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured post */}
        <div className="bg-[#111110] rounded-[24px] p-8 md:p-10 mb-8 hover:ring-2 hover:ring-red-700/30 transition-all group cursor-pointer">
          <div className="flex items-center gap-2 mb-5">
            <span className="px-3 py-1 bg-red-700 text-white rounded-full text-[11px] font-semibold">
              {FEATURED.category}
            </span>
            <span className="text-[12px] text-white/30">
              {FEATURED.date} · {FEATURED.readTime}
            </span>
          </div>
          <h2
            className="text-[clamp(22px,3.5vw,38px)] font-black tracking-[-1.5px] leading-[1.1] text-white mb-4 group-hover:text-red-400 transition-colors"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {FEATURED.title}
          </h2>
          <p className="text-[15px] leading-[1.75] text-white/45 font-light mb-6 max-w-2xl">
            {FEATURED.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-red-700 text-white flex items-center justify-center text-xs font-bold">
                {FEATURED.author.charAt(0)}
              </div>
              <span className="text-[13px] text-white/50">
                {FEATURED.author}
              </span>
            </div>
            <Link
              href={`/blog/${FEATURED.slug}`}
              className="flex items-center gap-2 text-[13px] font-semibold text-red-400 hover:text-red-300"
            >
              Read article <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Post grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white border border-stone-200 rounded-[20px] p-6 hover:border-red-200 hover:shadow-[0_4px_24px_rgba(192,57,43,0.07)] transition-all group"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-100 rounded-full text-[11px] font-semibold">
                  {post.category}
                </span>
                <span className="text-[12px] text-stone-400">
                  {post.readTime}
                </span>
              </div>
              <h3
                className="text-[17px] font-bold tracking-tight leading-snug mb-3 group-hover:text-red-700 transition-colors"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {post.title}
              </h3>
              <p className="text-[13.5px] leading-[1.7] text-stone-500 font-light mb-5">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#111110] text-white flex items-center justify-center text-xs font-bold">
                    {post.author.charAt(0)}
                  </div>
                  <span className="text-[12.5px] text-stone-500">
                    {post.author} · {post.date}
                  </span>
                </div>
                <ArrowRight
                  size={14}
                  className="text-stone-300 group-hover:text-red-700 transition-colors"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
