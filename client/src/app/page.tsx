"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  ShieldCheck,
  Wallet,
  Globe,
  ArrowRight,
  Star,
  CheckCircle2,
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Code2,
  Paintbrush,
  PenLine,
  BarChart3,
  Megaphone,
  Calculator,
  Camera,
  Handshake,
  Mail,
} from "lucide-react";
import { getHomePageData } from "@/lib/api";

// Inline SVGs
const IconTwitterX = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.733-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const IconLinkedin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const IconFacebook = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const IconInstagram = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const FEATURES = [
  {
    icon: <Briefcase size={22} className="text-red-700" />,
    title: "Premium Jobs",
    desc: "Quality opportunities in software, design, marketing, writing, and admin — curated for serious professionals.",
  },
  {
    icon: <ShieldCheck size={22} className="text-red-700" />,
    title: "Trusted Platform",
    desc: "Verified profiles, secure authentication, and transparent contract workflows for every engagement.",
  },
  {
    icon: <Wallet size={22} className="text-red-700" />,
    title: "Secure Payments",
    desc: "Escrow-based workflows give both clients and freelancers complete peace of mind on every project.",
  },
  {
    icon: <Globe size={22} className="text-red-700" />,
    title: "Local Excellence",
    desc: "Showcase Malawian skill to startups, businesses, NGOs, and investors looking for genuine excellence.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Create your account",
    desc: "Join as a freelancer or client. Build your profile, add your skills or project brief, and get verified in minutes.",
  },
  {
    num: "02",
    title: "Post or apply for jobs",
    desc: "Clients publish opportunities. Freelancers submit proposals, showcase their value, and compete professionally.",
  },
  {
    num: "03",
    title: "Collaborate and get paid",
    desc: "Work through contracts, communicate clearly, deliver great work, and receive secure payments on time.",
  },
];

const DEFAULT_CATEGORIES = [
  { icon: <Code2 size={22} />, label: "Development" },
  { icon: <Paintbrush size={22} />, label: "Design & Creative" },
  { icon: <PenLine size={22} />, label: "Writing & Copy" },
  { icon: <BarChart3 size={22} />, label: "Data & Analytics" },
  { icon: <Megaphone size={22} />, label: "Marketing" },
  { icon: <Calculator size={22} />, label: "Finance & Accounting" },
  { icon: <Camera size={22} />, label: "Video & Photography" },
  { icon: <Handshake size={22} />, label: "Admin & Support" },
];

const FAQS = [
  {
    q: "How does payment work on GigMalawi?",
    a: "Clients deposit funds into escrow before work begins. The funds are only released to the freelancer once you confirm the work is complete and satisfactory.",
  },
  {
    q: "What fees does GigMalawi charge?",
    a: "It's free to create an account and browse. GigMalawi charges a small platform fee only when a contract is successfully completed.",
  },
  {
    q: "Is GigMalawi only for people in Malawi?",
    a: "GigMalawi is built for the Malawian market, but clients from anywhere are welcome to hire Malawian talent.",
  },
  {
    q: "How do I know a freelancer is qualified?",
    a: "Freelancers complete detailed profiles and can go through verification. Clients can assess profile strength before hiring.",
  },
];

const FOOTER_LINKS = {
  Platform: [
    "Browse Jobs",
    "Find Freelancers",
    "Post a Job",
    "How it Works",
    "Pricing",
  ],
  Company: ["About Us", "Blog", "Careers", "Press", "Contact"],
  Support: [
    "Help Centre",
    "Trust & Safety",
    "Dispute Resolution",
    "Community Guidelines",
    "Accessibility",
  ],
  Legal: [
    "Terms of Service",
    "Privacy Policy",
    "Cookie Policy",
    "Acceptable Use",
  ],
};

const FOOTER_HREFS: Record<string, string> = {
  "Browse Jobs": "/jobs",
  "Find Freelancers": "/freelancers",
  "Post a Job": "/register?role=CLIENT",
  "How it Works": "/#how-it-works",
  Pricing: "/pricing",
  "About Us": "/about",
  Blog: "/blog",
  Careers: "/careers",
  Press: "/press",
  Contact: "/contact",
  "Help Centre": "/help",
  "Trust & Safety": "/trust-safety",
  "Dispute Resolution": "/dispute-resolution",
  "Community Guidelines": "/community-guidelines",
  Accessibility: "/accessibility",
  "Terms of Service": "/terms",
  "Privacy Policy": "/privacy",
  "Cookie Policy": "/cookies",
  "Acceptable Use": "/acceptable-use",
};

type HomeStats = {
  totalFreelancers: number;
  verifiedFreelancers: number;
  activeJobs: number;
  activeContracts: number;
};

type HomeJob = {
  id: string;
  title: string;
  category: string;
  description: string;
  budget: number;
  proposalsCount: number;
};

type FeaturedFreelancer = {
  id: string;
  userId?: string;
  fullName: string;
  professionalTitle: string;
  skills: string;
  hourlyRate?: number | null;
  yearsOfExperience?: number | null;
  location?: string;
  profileImage?: string;
  verificationStatus: string;
  preferredCategory?: string;
  topPortfolioTitle?: string;
  certifications?: string[];
};

type HomeCategory = {
  label: string;
  count: number;
};

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [featuredFreelancers, setFeaturedFreelancers] = useState<
    FeaturedFreelancer[]
  >([]);
  const [stats, setStats] = useState<HomeStats>({
    totalFreelancers: 0,
    verifiedFreelancers: 0,
    activeJobs: 0,
    activeContracts: 0,
  });
  const [latestJobs, setLatestJobs] = useState<HomeJob[]>([]);
  const [topCategories, setTopCategories] = useState<HomeCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomePage = async () => {
      try {
        const data = await getHomePageData();

        if (data?.stats) setStats(data.stats);
        if (Array.isArray(data?.latestJobs)) setLatestJobs(data.latestJobs);
        if (Array.isArray(data?.topCategories)) {
          setTopCategories(data.topCategories);
        }
        if (Array.isArray(data?.featuredFreelancers)) {
          setFeaturedFreelancers(data.featuredFreelancers);
        }
      } catch (error) {
        console.error("Failed to load homepage data", error);
      } finally {
        setLoading(false);
      }
    };

    loadHomePage();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  const metrics = useMemo(
    () => [
      {
        val: `${stats.totalFreelancers}+`,
        label: "Freelancers on the platform",
      },
      {
        val: `${stats.verifiedFreelancers}+`,
        label: "Verified freelancers",
      },
      {
        val: `${stats.activeJobs}+`,
        label: "Open jobs right now",
      },
      {
        val: `${stats.activeContracts}+`,
        label: "Active contracts",
      },
    ],
    [stats],
  );

  const categoriesToRender = useMemo(() => {
    if (topCategories.length === 0) {
      return DEFAULT_CATEGORIES.map((cat) => ({
        ...cat,
        count: "0 jobs",
        href: `/jobs?cat=${encodeURIComponent(cat.label)}`,
      }));
    }

    return topCategories.map((cat, i) => ({
      icon: DEFAULT_CATEGORIES[i % DEFAULT_CATEGORIES.length].icon,
      label: cat.label,
      count: `${cat.count} jobs`,
      href: `/jobs?cat=${encodeURIComponent(cat.label)}`,
    }));
  }, [topCategories]);

  return (
    <main
      className="min-h-screen bg-[#f9f7f4] text-[#111110] antialiased overflow-x-hidden"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f9f7f4]/92 border-b border-stone-200 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
            <span
              className="text-[22px] font-bold tracking-tight"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Gig<span className="text-red-700">Malawi</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-0.5">
            {["Browse Jobs", "Find Freelancers", "How it Works"].map((l) => (
              <Link
                key={l}
                href={FOOTER_HREFS[l] ?? "#"}
                className="px-4 py-2 rounded-lg text-[14px] text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-all"
              >
                {l}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden sm:block px-4 py-2 rounded-lg text-[14px] font-medium text-stone-600 hover:bg-stone-100 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-lg text-[14px] font-semibold transition-all"
            >
              Get Started
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden ml-1 p-2 rounded-lg text-stone-600 hover:bg-stone-100 transition-all"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#f9f7f4] px-6 py-4 flex flex-col gap-1">
            {(["Browse Jobs", "Find Freelancers", "How it Works"] as const).map(
              (l) => (
                <Link
                  key={l}
                  href={FOOTER_HREFS[l] ?? "#"}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-[15px] text-stone-700 hover:bg-stone-100 transition-all font-medium"
                >
                  {l}
                </Link>
              ),
            )}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 rounded-lg text-[15px] text-stone-700 hover:bg-stone-100 transition-all font-medium"
            >
              Sign In
            </Link>
          </div>
        )}
      </nav>

      <div className="pt-[68px] border-b border-stone-200">
        <div className="bg-red-700 py-3 flex items-center justify-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-red-300 flex-shrink-0" />
          <p className="text-[13px] text-white/90 font-medium tracking-wide">
            <strong className="text-white font-semibold">
              {stats.verifiedFreelancers}+ verified freelancers
            </strong>{" "}
            · Now accepting new clients across Malawi
          </p>
          <span className="w-1.5 h-1.5 rounded-full bg-red-300 flex-shrink-0" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-7 h-px bg-red-700 flex-shrink-0" />
              <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
                Malawi&apos;s #1 Freelance Platform
              </span>
            </div>

            <h1
              className="text-[clamp(46px,5.5vw,72px)] font-black leading-[1.0] tracking-[-2.5px] mb-7"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Hire great
              <br />
              Malawian
              <br />
              talent. <em className="text-red-700 italic">Fast.</em>
            </h1>

            <p className="text-[17px] leading-[1.75] text-stone-500 font-light max-w-[460px] mb-8">
              GigMalawi connects skilled professionals with businesses,
              startups, and individuals across Malawi — on a secure, modern
              platform built for serious work.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `/jobs?q=${searchQuery}`;
              }}
              className="flex items-center gap-2 bg-white border border-stone-200 rounded-[12px] p-1.5 shadow-sm mb-5 max-w-[480px]"
            >
              <Search
                size={17}
                className="text-stone-400 ml-2.5 flex-shrink-0"
              />
              <input
                type="text"
                placeholder="Search jobs or skills… e.g. 'web designer'"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-[14.5px] text-stone-700 placeholder-stone-400 outline-none py-2 pr-2"
              />
              <button
                type="submit"
                className="flex-shrink-0 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-[9px] text-[13.5px] font-semibold transition-all"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              <span className="text-[12px] text-stone-400 font-medium">
                Popular:
              </span>
              {categoriesToRender.slice(0, 5).map((tag) => (
                <Link
                  key={tag.label}
                  href={`/jobs?cat=${encodeURIComponent(tag.label)}`}
                  className="text-[12px] px-3 py-1.5 bg-white border border-stone-200 rounded-full text-stone-600 hover:border-red-300 hover:text-red-700 transition-all"
                >
                  {tag.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-stretch gap-3 mb-14">
              <Link
                href="/register?role=CLIENT"
                className="flex-1 min-w-[190px] flex flex-col gap-1 px-6 py-4 bg-red-700 hover:bg-red-800 text-white rounded-[12px] transition-all hover:-translate-y-px group"
              >
                <span className="flex items-center gap-2 font-bold text-[15px]">
                  Post a Job
                  <ArrowRight
                    size={15}
                    strokeWidth={2.5}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </span>
                <span className="text-[12px] text-white/65 font-light">
                  I want to hire talent
                </span>
              </Link>
              <Link
                href="/register?role=FREELANCER"
                className="flex-1 min-w-[190px] flex flex-col gap-1 px-6 py-4 border-2 border-stone-200 hover:border-red-300 bg-white text-stone-800 rounded-[12px] transition-all hover:-translate-y-px group"
              >
                <span className="flex items-center gap-2 font-bold text-[15px]">
                  Find Work
                  <ArrowRight
                    size={15}
                    strokeWidth={2.5}
                    className="group-hover:translate-x-0.5 transition-transform text-red-700"
                  />
                </span>
                <span className="text-[12px] text-stone-400 font-light">
                  I&apos;m a freelancer
                </span>
              </Link>
            </div>

            <div className="flex gap-10 pt-10 border-t border-stone-200 flex-wrap">
              {metrics.map((s) => (
                <div key={s.label}>
                  <p
                    className="text-[28px] font-bold tracking-[-1px] leading-none"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {s.val}
                  </p>
                  <p className="text-[12.5px] text-stone-400 mt-1.5">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-[20px] overflow-hidden shadow-[0_4px_40px_rgba(0,0,0,0.07)]">
            <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between">
              <h3
                className="text-[16px] font-bold tracking-tight"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Live Opportunities
              </h3>
              <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-full px-3 py-1.5 text-[12px] text-red-700 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block animate-pulse" />
                {loading ? "Loading..." : "Live now"}
              </div>
            </div>

            <div className="p-5 flex flex-col gap-3">
              {latestJobs.length === 0 ? (
                <div className="rounded-xl border border-stone-200 bg-[#f9f7f4] p-6 text-sm text-stone-500">
                  No open jobs yet.
                </div>
              ) : (
                latestJobs.slice(0, 4).map((job) => (
                  <div
                    key={job.id}
                    className="bg-[#f9f7f4] border border-stone-200 rounded-xl p-4 hover:border-red-200 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="text-[14.5px] font-semibold leading-snug">
                        {job.title}
                      </h4>
                      <span className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-red-50 text-red-600">
                        {job.category}
                      </span>
                    </div>
                    <p className="text-[13px] text-stone-500 leading-relaxed font-light mb-3.5 line-clamp-2">
                      {job.description}
                    </p>
                    <div className="flex items-center justify-between text-[12.5px]">
                      <span
                        className="font-bold text-red-700 text-[14px]"
                        style={{ fontFamily: "'Fraunces', serif" }}
                      >
                        MWK {job.budget.toLocaleString()}
                      </span>
                      <span className="text-stone-400">
                        {job.proposalsCount} proposals
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-5 pb-5 grid grid-cols-2 gap-3">
              <div className="bg-[#f9f7f4] border border-stone-200 rounded-xl px-4 py-3.5">
                <p className="text-[11px] text-stone-400 mb-1.5">
                  Payment Protection
                </p>
                <p
                  className="text-[15px] font-bold tracking-tight"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  Escrow Secured
                </p>
              </div>
              <div className="bg-[#f9f7f4] border border-stone-200 rounded-xl px-4 py-3.5">
                <p className="text-[11px] text-stone-400 mb-1.5">
                  Active Contracts
                </p>
                <p
                  className="text-[15px] font-bold tracking-tight"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {stats.activeContracts}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#111110] py-3.5 overflow-hidden">
        <div
          className="flex whitespace-nowrap animate-[marquee_22s_linear_infinite]"
          style={{ width: "max-content" }}
        >
          {[...categoriesToRender, ...categoriesToRender].map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 px-7 text-[13px] font-medium text-white/50 tracking-wide"
            >
              <span className="w-1 h-1 rounded-full bg-red-700 flex-shrink-0" />
              {skill.label}
            </span>
          ))}
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 py-[100px]">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-6 h-px bg-red-700 flex-shrink-0" />
              <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
                Explore
              </span>
            </div>
            <h2
              className="text-[clamp(28px,3.5vw,44px)] font-black tracking-[-1.5px] leading-[1.08]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Browse by category
            </h2>
          </div>
          <Link
            href="/jobs"
            className="flex items-center gap-2 text-[14px] font-semibold text-red-700 hover:text-red-800 transition-colors"
          >
            View all jobs <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categoriesToRender.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group bg-white border border-stone-200 rounded-[16px] p-6 hover:border-red-200 hover:shadow-[0_4px_24px_rgba(192,57,43,0.07)] hover:-translate-y-px transition-all"
            >
              <div className="w-11 h-11 rounded-[12px] bg-red-50 border border-red-100 flex items-center justify-center mb-4 text-red-700 group-hover:bg-red-100 transition-colors">
                {cat.icon}
              </div>
              <p
                className="text-[15px] font-bold tracking-tight mb-1"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {cat.label}
              </p>
              <p className="text-[12.5px] text-stone-400">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-[100px]">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-6 h-px bg-red-700 flex-shrink-0" />
              <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
                Verified Talent
              </span>
            </div>
            <h2
              className="text-[clamp(28px,3.5vw,44px)] font-black tracking-[-1.5px] leading-[1.08]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Featured freelancers
            </h2>
          </div>

          <Link
            href="/freelancers"
            className="flex items-center gap-2 text-[14px] font-semibold text-red-700 hover:text-red-800 transition-colors"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <div className="bg-white border border-stone-200 rounded-xl p-6 text-stone-500">
            Loading freelancers...
          </div>
        ) : featuredFreelancers.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-xl p-6 text-stone-500">
            No freelancers yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {featuredFreelancers.map((f) => (
              <div
                key={f.id}
                className="bg-white border border-stone-200 rounded-[16px] p-6 hover:border-red-200 hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3
                      className="font-bold text-[16px]"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {f.fullName}
                    </h3>
                    <p className="text-sm text-stone-500">
                      {f.professionalTitle}
                    </p>
                  </div>

                  {f.verificationStatus === "VERIFIED" && (
                    <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                      <ShieldCheck size={12} />
                      Verified
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(f.skills || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .slice(0, 4)
                    .map((s) => (
                      <span
                        key={s}
                        className="text-xs px-2 py-1 bg-stone-100 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                </div>

                <div className="mt-4 text-sm text-stone-500 space-y-1">
                  <p>
                    💰{" "}
                    {f.hourlyRate
                      ? `MWK ${f.hourlyRate.toLocaleString()}`
                      : "Negotiable"}
                  </p>
                  <p>📍 {f.location || "Malawi"}</p>
                  <p>⭐ {f.yearsOfExperience || 0} years</p>
                  {f.topPortfolioTitle && <p>📁 {f.topPortfolioTitle}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#f3f0eb] border-y border-stone-200 py-[100px]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-14">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-6 h-px bg-red-700 flex-shrink-0" />
                <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
                  Why GigMalawi
                </span>
              </div>
              <h2
                className="text-[clamp(30px,3.5vw,46px)] font-black tracking-[-1.5px] leading-[1.08]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Built for serious work in Malawi
              </h2>
            </div>
            <p className="text-[16px] leading-[1.75] text-stone-500 font-light">
              A premium marketplace where skilled professionals and serious
              clients meet — built for results, not just browsing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white border border-stone-200 rounded-[16px] p-7 hover:border-red-200 hover:shadow-[0_4px_24px_rgba(192,57,43,0.07)] hover:-translate-y-px transition-all"
              >
                <div className="w-11 h-11 rounded-[12px] bg-red-50 border border-red-100 flex items-center justify-center mb-5">
                  {f.icon}
                </div>
                <h3
                  className="text-[17px] font-bold tracking-tight mb-2.5"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {f.title}
                </h3>
                <p className="text-[13.5px] leading-[1.7] text-stone-500 font-light">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[#111110] py-[100px] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-6 h-px bg-red-700 flex-shrink-0" />
              <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
                How it Works
              </span>
            </div>
            <h2
              className="text-[clamp(32px,4vw,52px)] font-black tracking-[-2px] leading-[1.05] text-white max-w-[560px]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Up and running in three steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/10 rounded-[20px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/8">
            {STEPS.map((step) => (
              <div key={step.num} className="px-10 py-11">
                <p
                  className="text-[72px] font-black text-white/[0.04] tracking-[-4px] leading-none mb-4 select-none"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {step.num}
                </p>
                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-red-900/40 bg-red-950/40 text-[12px] font-semibold text-red-300 mb-5 tracking-wide">
                  Step {step.num}
                </div>
                <h3
                  className="text-[21px] font-bold tracking-[-0.5px] text-white mb-3"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-white/40 font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-[100px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={17}
                  fill="#f59e0b"
                  className="text-amber-400"
                />
              ))}
            </div>
            <blockquote
              className="text-[clamp(20px,2.5vw,28px)] font-bold tracking-tight leading-[1.35] mb-8"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              "GigMalawi gives startups and businesses direct access to{" "}
              <em className="text-red-700 italic">real local talent</em> on a
              secure and modern platform."
            </blockquote>
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-red-700 flex items-center justify-center font-bold text-[15px] text-white flex-shrink-0">
                GM
              </div>
              <div>
                <p className="font-semibold text-[14.5px]">GigMalawi Team</p>
                <p className="text-[12.5px] text-stone-400">
                  Building premium freelance infrastructure for Malawi
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div
                key={m.val + m.label}
                className="bg-white border border-stone-200 rounded-[16px] p-7 hover:border-red-200 transition-colors"
              >
                <p
                  className="text-[44px] font-black tracking-[-2.5px] leading-none text-red-700 mb-2"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {m.val}
                </p>
                <p className="text-[13px] text-stone-500 font-light leading-snug">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3f0eb] border-y border-stone-200 py-[80px] px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <span className="w-6 h-px bg-red-700 flex-shrink-0" />
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
              Stay in the loop
            </span>
            <span className="w-6 h-px bg-red-700 flex-shrink-0" />
          </div>
          <h2
            className="text-[clamp(26px,3vw,38px)] font-black tracking-[-1.5px] leading-[1.1] mb-4"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Get the best Malawian jobs
            <br />
            delivered to your inbox
          </h2>
          <p className="text-[15px] text-stone-500 font-light mb-8 max-w-md mx-auto">
            Join freelancers and clients who receive weekly job alerts and
            platform updates.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-6 py-4 bg-green-50 border border-green-200 rounded-[12px] text-green-700 font-medium text-[15px]">
              <CheckCircle2 size={18} />
              You&apos;re subscribed! Check your inbox.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex gap-2 max-w-md mx-auto"
            >
              <div className="flex-1 flex items-center gap-2 bg-white border border-stone-200 rounded-[10px] px-4 shadow-sm">
                <Mail size={16} className="text-stone-400 flex-shrink-0" />
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-transparent py-3.5 text-[14.5px] text-stone-700 placeholder-stone-400 outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex-shrink-0 px-6 py-3.5 bg-red-700 hover:bg-red-800 text-white rounded-[10px] text-[14.5px] font-semibold transition-all"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-[100px]">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <span className="w-6 h-px bg-red-700 flex-shrink-0" />
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700">
              FAQ
            </span>
            <span className="w-6 h-px bg-red-700 flex-shrink-0" />
          </div>
          <h2
            className="text-[clamp(28px,3.5vw,44px)] font-black tracking-[-1.5px] leading-[1.08]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Common questions answered
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-stone-200">
          {FAQS.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left group"
              >
                <span className="text-[16px] font-semibold text-[#111110] group-hover:text-red-700 transition-colors leading-snug">
                  {faq.q}
                </span>
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 group-hover:border-red-200 group-hover:text-red-700 transition-all">
                  {openFaq === i ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown size={15} />
                  )}
                </span>
              </button>
              {openFaq === i && (
                <p className="mt-4 text-[14.5px] leading-[1.75] text-stone-500 font-light pr-12">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-[100px]">
        <div className="max-w-7xl mx-auto relative overflow-hidden bg-red-700 rounded-[24px] px-8 md:px-20 py-[72px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="pointer-events-none absolute top-[-80px] right-[200px] w-[300px] h-[300px] rounded-full bg-white/[0.04]" />
          <div className="pointer-events-none absolute bottom-[-120px] right-[-40px] w-[360px] h-[360px] rounded-full bg-white/[0.04]" />

          <div>
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-white/55 mb-4">
              Get started today
            </p>
            <h2
              className="text-[clamp(28px,3.5vw,48px)] font-black tracking-[-2px] leading-[1.05] text-white mb-4"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Ready to hire or
              <br />
              start earning?
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/60 font-light max-w-[400px] mb-8">
              Join hundreds of freelancers and clients building a better future
              for work in Malawi.
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                "Free to create an account",
                "No platform fees to browse",
                "Secure escrow workflows",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <CheckCircle2
                    size={15}
                    className="text-white/60 flex-shrink-0"
                  />
                  <span className="text-[14px] text-white/65">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:max-w-[240px] lg:ml-auto">
            <Link
              href="/register"
              className="w-full py-4 px-6 bg-white text-red-700 rounded-[10px] text-[15px] font-bold text-center hover:bg-[#f9f7f4] transition-all"
            >
              Create free account
            </Link>
            <Link
              href="/login"
              className="w-full py-4 px-6 border border-white/25 text-white/85 rounded-[10px] text-[15px] font-medium text-center hover:border-white/50 transition-all"
            >
              Sign in to platform
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#111110] px-6 pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-10 pb-14 border-b border-white/8">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
                <span
                  className="text-[20px] font-bold text-white tracking-tight"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  Gig<span className="text-red-600">Malawi</span>
                </span>
              </Link>
              <p className="text-[13.5px] text-white/35 font-light leading-relaxed mb-6 max-w-[220px]">
                Malawi&apos;s premium platform connecting freelancers with
                clients for real, paid work.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: <IconTwitterX />, href: "#" },
                  { icon: <IconLinkedin />, href: "#" },
                  { icon: <IconFacebook />, href: "#" },
                  { icon: <IconInstagram />, href: "#" },
                ].map((s, i) => (
                  <Link
                    key={i}
                    href={s.href}
                    className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/35 hover:text-white hover:border-white/25 transition-all"
                  >
                    {s.icon}
                  </Link>
                ))}
              </div>
            </div>

            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35 mb-4">
                  {heading}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <Link
                        href={FOOTER_HREFS[link] ?? "#"}
                        className="text-[13.5px] text-white/45 hover:text-white/80 transition-colors font-light"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[13px] text-white/20">
              © 2026 GigMalawi Ltd. All rights reserved.
            </p>
            <p className="text-[13px] text-white/20">Built with ❤ in Malawi</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
