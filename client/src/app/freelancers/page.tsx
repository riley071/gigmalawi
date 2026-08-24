"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShieldCheck,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  Briefcase,
} from "lucide-react";
import { getPublicFreelancers } from "@/lib/api";

type PublicFreelancer = {
  id: string;
  userId?: string;
  fullName: string;
  email: string;
  professionalTitle: string;
  bio: string;
  skills: string;
  hourlyRate?: number | null;
  yearsOfExperience?: number | null;
  location?: string;
  profileImage?: string;
  availability?: boolean;
  preferredCategory?: string;
  verificationStatus: string;
  portfolios?: Array<{
    id: string;
    title: string;
    description?: string | null;
    projectUrl?: string | null;
  }>;
  certifications?: Array<{ id: string; name: string }>;
};

const CATEGORIES = [
  "All",
  "Development",
  "Design",
  "Writing",
  "Data",
  "Finance",
  "Marketing",
  "General",
];

const AVATAR_COLORS = [
  "bg-red-700",
  "bg-stone-800",
  "bg-amber-700",
  "bg-emerald-700",
  "bg-blue-700",
  "bg-violet-700",
];

function getAvatarColor(name: string) {
  const i = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[i];
}

export default function FreelancersPage() {
  const [freelancers, setFreelancers] = useState<PublicFreelancer[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const loadFreelancers = async (q?: string) => {
    setLoading(true);
    try {
      const data = await getPublicFreelancers({ q });
      setFreelancers(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFreelancers();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadFreelancers(query);
  };

  const filtered =
    activeCategory === "All"
      ? freelancers
      : freelancers.filter(
          (f) =>
            f.preferredCategory?.toLowerCase() === activeCategory.toLowerCase(),
        );

  const verifiedCount = freelancers.filter(
    (f) => f.verificationStatus === "VERIFIED",
  ).length;

  return (
    <main
      className="min-h-screen bg-[#f6f3ef] text-[#111110]"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#f6f3ef]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
            <span
              className="text-[22px] font-bold tracking-tight"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Gig<span className="text-red-700">Malawi</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-stone-500">
            <Link
              href="/jobs"
              className="hover:text-[#111110] transition-colors"
            >
              Browse Jobs
            </Link>
            <Link href="/freelancers" className="text-[#111110]">
              Freelancers
            </Link>
            <Link
              href="/about"
              className="hover:text-[#111110] transition-colors"
            >
              About
            </Link>
          </nav>

          <div className="flex gap-2">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-[13.5px] font-medium text-stone-600 hover:bg-stone-100 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2.5 bg-[#111110] hover:bg-stone-800 text-white rounded-lg text-[13.5px] font-semibold transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-red-700 mb-4">
              Talent Directory
            </p>
            <h1
              className="text-[clamp(36px,4.5vw,58px)] font-black tracking-[-2.5px] leading-[1.02]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Find your next
              <br />
              <span className="text-red-700">collaborator.</span>
            </h1>
            <p className="mt-4 text-[15px] leading-[1.8] text-stone-500 max-w-[500px]">
              Skilled Malawian professionals across development, design,
              writing, data, and more — ready to work with you.
            </p>
          </div>

          {/* Stats */}
          {!loading && (
            <div className="flex gap-6 shrink-0">
              <div className="text-center">
                <p
                  className="text-[36px] font-black tracking-tight text-[#111110]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {freelancers.length}
                </p>
                <p className="text-[12px] text-stone-400 font-medium mt-0.5">
                  Freelancers
                </p>
              </div>
              <div className="w-px bg-stone-200" />
              <div className="text-center">
                <p
                  className="text-[36px] font-black tracking-tight text-emerald-600"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {verifiedCount}
                </p>
                <p className="text-[12px] text-stone-400 font-medium mt-0.5">
                  Verified
                </p>
              </div>
              <div className="w-px bg-stone-200" />
              <div className="text-center">
                <p
                  className="text-[36px] font-black tracking-tight text-[#111110]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {filtered.filter((f) => f.availability).length}
                </p>
                <p className="text-[12px] text-stone-400 font-medium mt-0.5">
                  Available
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="mt-8 flex items-center gap-2 bg-white border border-stone-200 rounded-[14px] p-1.5 shadow-sm max-w-[560px]"
        >
          <Search size={16} className="text-stone-400 ml-3 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by name, title, skills, or location…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-[14px] text-stone-700 placeholder-stone-400 outline-none py-2.5 pr-2"
          />
          <button
            type="submit"
            className="flex-shrink-0 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-[10px] text-[13px] font-semibold transition-all"
          >
            Search
          </button>
        </form>

        {/* Category filters */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-[12.5px] font-semibold border transition-all ${
                activeCategory === cat
                  ? "bg-[#111110] text-white border-[#111110]"
                  : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-stone-200 rounded-[20px] p-6 animate-pulse"
              >
                <div className="flex gap-3 items-center">
                  <div className="w-12 h-12 rounded-full bg-stone-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 bg-stone-100 rounded w-2/3" />
                    <div className="h-3 bg-stone-100 rounded w-1/2" />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-3 bg-stone-100 rounded w-full" />
                  <div className="h-3 bg-stone-100 rounded w-4/5" />
                  <div className="h-3 bg-stone-100 rounded w-3/5" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[20px] border border-stone-200 bg-white p-12 text-center">
            <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-4">
              <Search size={22} className="text-stone-400" />
            </div>
            <h3
              className="text-[20px] font-bold"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              No freelancers found
            </h3>
            <p className="mt-2 text-[14px] text-stone-400">
              Try adjusting your search or category filter.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
                loadFreelancers();
              }}
              className="mt-5 px-5 py-2.5 bg-[#111110] text-white rounded-lg text-[13px] font-semibold"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-[12.5px] text-stone-400 mb-5 font-medium">
              Showing{" "}
              <span className="text-[#111110] font-bold">
                {filtered.length}
              </span>{" "}
              freelancer{filtered.length !== 1 ? "s" : ""}
              {activeCategory !== "All" && ` in ${activeCategory}`}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((freelancer) => (
                <div
                  key={freelancer.id}
                  className="group bg-white border border-stone-200 rounded-[20px] p-6 hover:border-stone-300 hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-full ${getAvatarColor(freelancer.fullName)} text-white flex items-center justify-center text-[15px] font-bold flex-shrink-0`}
                      >
                        {freelancer.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h2
                          className="text-[15px] font-bold tracking-tight leading-tight"
                          style={{ fontFamily: "'Fraunces', serif" }}
                        >
                          {freelancer.fullName}
                        </h2>
                        <p className="text-[12px] text-stone-400 mt-0.5">
                          {freelancer.professionalTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      {freelancer.verificationStatus === "VERIFIED" && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-semibold">
                          <ShieldCheck size={10} />
                          Verified
                        </span>
                      )}
                      {freelancer.availability && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-[10.5px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                          Available
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="mt-4 text-[13px] leading-[1.75] text-stone-500 line-clamp-2 flex-1">
                    {freelancer.bio || "No bio added yet."}
                  </p>

                  {/* Skills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {(freelancer.skills || "")
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                      .slice(0, 4)
                      .map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 text-[11px] font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    {(freelancer.skills || "").split(",").filter(Boolean)
                      .length > 4 && (
                      <span className="px-2.5 py-1 rounded-full bg-stone-100 text-stone-400 text-[11px]">
                        +
                        {(freelancer.skills || "").split(",").filter(Boolean)
                          .length - 4}{" "}
                        more
                      </span>
                    )}
                  </div>

                  {/* Meta row */}
                  <div className="mt-4 pt-4 border-t border-stone-100 grid grid-cols-2 gap-y-2 text-[12px] text-stone-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={11} className="text-stone-400" />
                      {freelancer.location || "Malawi"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={11} className="text-stone-400" />
                      {freelancer.yearsOfExperience ?? 0} yrs exp
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star size={11} className="text-stone-400" />
                      {freelancer.hourlyRate
                        ? `MWK ${freelancer.hourlyRate.toLocaleString()}/hr`
                        : "Negotiable"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={11} className="text-stone-400" />
                      {freelancer.preferredCategory || "General"}
                    </span>
                  </div>

                  {/* Portfolio preview */}
                  {freelancer.portfolios?.length ? (
                    <div className="mt-4 rounded-[10px] bg-[#f6f3ef] border border-stone-200 p-3.5">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-stone-400 font-bold mb-1">
                        Portfolio
                      </p>
                      <p className="text-[13px] font-semibold text-[#111110] leading-tight">
                        {freelancer.portfolios[0].title}
                      </p>
                      {freelancer.portfolios[0].description && (
                        <p className="mt-0.5 text-[12px] text-stone-400 line-clamp-1">
                          {freelancer.portfolios[0].description}
                        </p>
                      )}
                    </div>
                  ) : null}

                  {/* CTA */}
                  <Link
                    href={`/freelancers/${freelancer.id}`}
                    className="mt-4 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] border border-stone-200 text-[13px] font-semibold text-[#111110] hover:bg-[#111110] hover:text-white hover:border-[#111110] transition-all duration-200 group-hover:border-stone-300"
                  >
                    View Profile
                    <ChevronRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Footer CTA */}
      <section className="border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2
              className="text-[26px] font-black tracking-tight"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Are you a freelancer?
            </h2>
            <p className="mt-1.5 text-[14px] text-stone-500">
              Join GigMalawi and get discovered by clients across Malawi.
            </p>
          </div>
          <Link
            href="/register"
            className="flex-shrink-0 px-6 py-3 bg-red-700 hover:bg-red-800 text-white rounded-[12px] text-[14px] font-bold transition-all"
          >
            Create your profile →
          </Link>
        </div>
      </section>
    </main>
  );
}
