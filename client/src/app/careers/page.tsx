// ─────────────────────────────────────────────
// CAREERS  →  src/app/careers/page.tsx
// ─────────────────────────────────────────────
import SiteLayout from "@/components/SiteLayout";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";

const ROLES = [
  {
    title: "Senior Frontend Engineer",
    dept: "Engineering",
    type: "Full-time",
    location: "Blantyre, Malawi",
    slug: "senior-frontend-engineer",
  },
  {
    title: "Product Designer",
    dept: "Design",
    type: "Full-time",
    location: "Lilongwe, Malawi",
    slug: "product-designer",
  },
  {
    title: "Community Manager",
    dept: "Operations",
    type: "Full-time",
    location: "Remote (Malawi)",
    slug: "community-manager",
  },
  {
    title: "Business Development Associate",
    dept: "Growth",
    type: "Full-time",
    location: "Blantyre, Malawi",
    slug: "biz-dev-associate",
  },
  {
    title: "Customer Support Specialist",
    dept: "Support",
    type: "Part-time",
    location: "Remote (Malawi)",
    slug: "support-specialist",
  },
];

const PERKS = [
  {
    icon: "🌍",
    title: "Mission-driven work",
    desc: "Help build the economic infrastructure of Malawi's digital economy.",
  },
  {
    icon: "💰",
    title: "Competitive pay",
    desc: "Market-rate salaries benchmarked against regional and global standards.",
  },
  {
    icon: "🏠",
    title: "Flexible working",
    desc: "Hybrid and remote options available for most roles.",
  },
  {
    icon: "📈",
    title: "Equity opportunity",
    desc: "Team members share in the success they help create.",
  },
  {
    icon: "📚",
    title: "Learning budget",
    desc: "MWK 200,000 annual budget for courses, conferences, and books.",
  },
  {
    icon: "🤝",
    title: "Inclusive culture",
    desc: "A diverse, respectful team that values every voice.",
  },
];

export function CareersPage() {
  return (
    <SiteLayout>
      <section className="bg-[#111110] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-500 mb-5 flex items-center gap-2">
            <span className="w-5 h-px bg-red-500" />
            Join the team
          </p>
          <h1
            className="text-[clamp(36px,5vw,64px)] font-black tracking-[-2.5px] leading-[1.04] text-white mb-6"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Build Malawi's
            <br />
            future with us.
          </h1>
          <p className="text-[17px] text-white/45 font-light max-w-xl leading-[1.8]">
            We're a small, ambitious team on a mission to transform how skilled
            Malawians find work and how businesses find talent. Come build it
            with us.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2
          className="text-[clamp(26px,3.5vw,38px)] font-black tracking-[-1.5px] mb-10"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Why work at GigMalawi
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PERKS.map((p) => (
            <div
              key={p.title}
              className="bg-white border border-stone-200 rounded-[16px] p-6 hover:border-red-200 transition-colors"
            >
              <div className="text-2xl mb-4">{p.icon}</div>
              <h3
                className="text-[16px] font-bold tracking-tight mb-2"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {p.title}
              </h3>
              <p className="text-[13.5px] text-stone-500 font-light leading-[1.7]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-[#f3f0eb] border-y border-stone-200 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-[clamp(26px,3.5vw,38px)] font-black tracking-[-1.5px] mb-10"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Open roles
          </h2>
          <div className="space-y-3">
            {ROLES.map((role) => (
              <Link
                key={role.slug}
                href={`/careers/${role.slug}`}
                className="flex items-center justify-between gap-6 bg-white border border-stone-200 rounded-[16px] px-6 py-5 hover:border-red-200 hover:shadow-sm transition-all group"
              >
                <div>
                  <p
                    className="text-[16px] font-bold text-[#111110] mb-1.5"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {role.title}
                  </p>
                  <div className="flex flex-wrap gap-3 text-[12.5px] text-stone-500">
                    <span className="px-2.5 py-1 bg-stone-100 rounded-full">
                      {role.dept}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {role.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {role.location}
                    </span>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="text-stone-300 group-hover:text-red-700 flex-shrink-0 transition-colors"
                />
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-stone-500">
            Don't see a fit? Send your CV to{" "}
            <a
              href="mailto:careers@gigmalawi.com"
              className="text-red-700 font-medium hover:underline"
            >
              careers@gigmalawi.com
            </a>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

export default CareersPage;
