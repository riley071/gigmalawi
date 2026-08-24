// ─────────────────────────────────────────────
// HELP CENTRE  →  src/app/help/page.tsx
// ─────────────────────────────────────────────
import SiteLayout from "@/components/SiteLayout";
import Link from "next/link";
import {
  Search,
  ChevronRight,
  BookOpen,
  CreditCard,
  Users,
  ShieldCheck,
  ScrollText,
  Settings,
} from "lucide-react";

const CATEGORIES = [
  {
    icon: <BookOpen size={20} />,
    title: "Getting started",
    desc: "Set up your account and learn the basics",
    href: "/help/getting-started",
    count: "12 articles",
  },
  {
    icon: <CreditCard size={20} />,
    title: "Payments & escrow",
    desc: "How payments, escrow, and payouts work",
    href: "/help/payments",
    count: "9 articles",
  },
  {
    icon: <Users size={20} />,
    title: "For clients",
    desc: "Posting jobs, managing proposals, hiring",
    href: "/help/clients",
    count: "14 articles",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "For freelancers",
    desc: "Profiles, proposals, getting paid",
    href: "/help/freelancers",
    count: "16 articles",
  },
  {
    icon: <ScrollText size={20} />,
    title: "Contracts",
    desc: "Signing, milestones, and completions",
    href: "/help/contracts",
    count: "8 articles",
  },
  {
    icon: <Settings size={20} />,
    title: "Account & settings",
    desc: "Privacy, security, and account management",
    href: "/help/account",
    count: "11 articles",
  },
];

const POPULAR = [
  "How does escrow payment work?",
  "How do I post my first job?",
  "How do I submit a proposal?",
  "When will I receive my payment?",
  "How do I verify my account?",
  "Can I cancel a contract?",
];

export function HelpCentrePage() {
  return (
    <SiteLayout>
      {/* Header */}
      <section className="bg-[#111110] py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h1
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-2px] leading-[1.05] text-white mb-6"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            How can we help?
          </h1>
          <div className="flex items-center gap-2 bg-white rounded-[12px] px-4 py-1 shadow-lg">
            <Search size={18} className="text-stone-400 flex-shrink-0" />
            <input
              placeholder="Search for answers… e.g. 'how do I get paid'"
              className="flex-1 py-3.5 text-[15px] text-[#111110] placeholder-stone-400 outline-none bg-transparent"
            />
            <button className="flex-shrink-0 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-[9px] text-[13.5px] font-semibold transition-all">
              Search
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Categories */}
        <h2
          className="text-[clamp(22px,3vw,32px)] font-black tracking-[-1.2px] mb-8"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Browse by topic
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="bg-white border border-stone-200 rounded-[16px] p-6 hover:border-red-200 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-red-700 flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                {cat.icon}
              </div>
              <h3
                className="text-[16px] font-bold tracking-tight mb-1"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {cat.title}
              </h3>
              <p className="text-[13px] text-stone-500 font-light mb-3">
                {cat.desc}
              </p>
              <p className="text-[12px] text-red-700 font-semibold">
                {cat.count}
              </p>
            </Link>
          ))}
        </div>

        {/* Popular */}
        <div className="bg-[#f3f0eb] border border-stone-200 rounded-[20px] p-7">
          <h2
            className="text-[18px] font-bold tracking-tight mb-5"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Popular questions
          </h2>
          <div className="space-y-1">
            {POPULAR.map((q) => (
              <Link
                key={q}
                href="#"
                className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl bg-white border border-stone-200 hover:border-red-200 transition-all group"
              >
                <span className="text-[14px] text-[#111110]">{q}</span>
                <ChevronRight
                  size={15}
                  className="text-stone-300 group-hover:text-red-700 flex-shrink-0 transition-colors"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Contact prompt */}
        <div className="mt-10 text-center">
          <p className="text-[14px] text-stone-500">
            Can't find what you're looking for?{" "}
            <Link
              href="/contact"
              className="text-red-700 font-semibold hover:text-red-800"
            >
              Contact our support team →
            </Link>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}

export default HelpCentrePage;
