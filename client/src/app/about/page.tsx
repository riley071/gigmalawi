import SiteLayout from "@/components/SiteLayout";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Globe,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const TEAM = [
  { name: "Amara Mwale", role: "Chief Executive Officer", initials: "AM" },
  { name: "Kondwani Phiri", role: "Chief Technology Officer", initials: "KP" },
  { name: "Dalitso Banda", role: "Head of Product", initials: "DB" },
  { name: "Pemphero Chirwa", role: "Head of Operations", initials: "PC" },
  { name: "Tionge Nkosi", role: "Lead Designer", initials: "TN" },
  { name: "Fyness Tembo", role: "Head of Community", initials: "FT" },
];

const VALUES = [
  {
    icon: <Users size={22} />,
    title: "Community first",
    desc: "Every decision we make starts with the question: does this serve Malawian freelancers and clients better?",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Trust and safety",
    desc: "We build secure, transparent systems that protect both sides of every working relationship.",
  },
  {
    icon: <Globe size={22} />,
    title: "Local excellence",
    desc: "We believe Malawian talent deserves a world-class platform to showcase it — not a second-rate import.",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Enabling growth",
    desc: "We measure success by how many careers we help build and how many businesses we help grow.",
  },
];

export default function AboutPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-[#111110] py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="w-6 h-px bg-red-700 flex-shrink-0" />
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-500">
              Our story
            </span>
          </div>
          <h1
            className="text-[clamp(40px,6vw,72px)] font-black leading-[1.02] tracking-[-3px] text-white mb-8"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            We're building the
            <br />
            future of work
            <br />
            <em className="text-red-500 italic">in Malawi.</em>
          </h1>
          <p className="text-[17px] leading-[1.8] text-white/50 font-light max-w-2xl">
            GigMalawi was founded in 2024 with a single conviction: Malawi has
            extraordinary talent, and it deserves a world-class platform to
            connect that talent with real opportunities.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700 mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-red-700" />
              Our mission
            </p>
            <h2
              className="text-[clamp(28px,4vw,44px)] font-black tracking-[-1.5px] leading-[1.08] mb-6"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Unlock economic opportunity through dignified work
            </h2>
            <p className="text-[16px] leading-[1.8] text-stone-500 font-light">
              We believe every skilled Malawian professional deserves access to
              serious, well-paying work. And every business in Malawi — from
              NGOs to startups — deserves easy access to elite local talent.
              GigMalawi is the bridge.
            </p>
          </div>
          <div className="bg-white border border-stone-200 rounded-[24px] p-8">
            <div className="grid grid-cols-2 gap-5">
              {[
                { val: "2024", label: "Founded" },
                { val: "500+", label: "Freelancers" },
                { val: "150+", label: "Active jobs" },
                { val: "98%", label: "Satisfaction" },
              ].map((s) => (
                <div key={s.label}>
                  <p
                    className="text-[36px] font-black tracking-[-2px] leading-none text-red-700 mb-1"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {s.val}
                  </p>
                  <p className="text-[13px] text-stone-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f3f0eb] border-y border-stone-200 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700 mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-red-700" />
              Our values
            </p>
            <h2
              className="text-[clamp(28px,4vw,44px)] font-black tracking-[-1.5px] leading-[1.08]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              What we stand for
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white border border-stone-200 rounded-[16px] p-7 hover:border-red-200 transition-colors"
              >
                <div className="w-11 h-11 rounded-[12px] bg-red-50 border border-red-100 flex items-center justify-center text-red-700 mb-5">
                  {v.icon}
                </div>
                <h3
                  className="text-[17px] font-bold tracking-tight mb-2.5"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-[13.5px] leading-[1.7] text-stone-500 font-light">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700 mb-4 flex items-center gap-2">
            <span className="w-5 h-px bg-red-700" />
            The team
          </p>
          <h2
            className="text-[clamp(28px,4vw,44px)] font-black tracking-[-1.5px] leading-[1.08]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Built by Malawians, for Malawi
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-stone-200 rounded-[16px] p-6 flex items-center gap-4 hover:border-red-200 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-red-700 text-white flex items-center justify-center font-bold text-[15px] flex-shrink-0">
                {member.initials}
              </div>
              <div>
                <p className="text-[15px] font-bold tracking-tight text-[#111110]">
                  {member.name}
                </p>
                <p className="text-[12.5px] text-stone-400 mt-0.5">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto bg-red-700 rounded-[24px] px-10 py-14 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="text-[clamp(24px,3vw,36px)] font-black tracking-[-1.5px] text-white mb-2"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Join the movement
            </h2>
            <p className="text-[15px] text-white/60 font-light">
              Be part of Malawi's premier freelance community.
            </p>
          </div>
          <Link
            href="/register"
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-4 bg-white text-red-700 rounded-[12px] font-bold text-[15px] hover:bg-stone-50 transition-all"
          >
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
