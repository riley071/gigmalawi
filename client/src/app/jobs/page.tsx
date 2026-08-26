"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { getAllJobs } from "@/lib/api";
import DashboardShell from "../dashboard/DashboardShell";
import {
  Search,
  SlidersHorizontal,
  Banknote,
  Clock,
  Briefcase,
  Tag,
  ArrowRight,
  X,
  ChevronDown,
  LayoutGrid,
  LayoutList,
  ArrowUpDown,
} from "lucide-react";

type Job = {
  id: string;
  title: string;
  description: string;
  budget: number;
  category: string;
  deadline: string;
  skillsRequired?: string | null;
  experienceLevel?: string | null;
  client?: { fullName: string; email: string };
};

const CATEGORIES = [
  "All",
  "Web Design",
  "Mobile Development",
  "UI/UX Design",
  "Graphic Design",
  "Copywriting",
  "Social Media",
  "Data & Analytics",
  "Video & Photography",
  "Finance & Accounting",
  "Admin & Support",
  "Marketing",
  "Other",
];

const EXPERIENCE_LEVELS = ["All levels", "Beginner", "Intermediate", "Expert"];

const SORT_OPTIONS = [
  { val: "newest", label: "Newest first" },
  { val: "budget_high", label: "Highest budget" },
  { val: "budget_low", label: "Lowest budget" },
  { val: "deadline", label: "Earliest deadline" },
];

function daysLeft(deadline: string) {
  return Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
}

function JobCardGrid({ job }: { job: Job }) {
  const days = daysLeft(job.deadline);
  const skills =
    job.skillsRequired
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) ?? [];

  return (
    <div className="group bg-white border border-stone-200 rounded-[20px] p-6 hover:border-red-200 hover:shadow-[0_4px_28px_rgba(192,57,43,0.09)] transition-all flex flex-col">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <span className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-100 rounded-full text-[11.5px] font-semibold">
          {job.category}
        </span>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {days <= 5 && days > 0 && (
            <span className="px-2 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full text-[11px] font-semibold">
              Closing soon
            </span>
          )}
          <span
            className={`flex items-center gap-1 text-[12px] font-medium ${days <= 0 ? "text-stone-400" : days <= 5 ? "text-amber-600" : "text-stone-400"}`}
          >
            <Clock size={12} />
            {days <= 0 ? "Expired" : `${days}d left`}
          </span>
        </div>
      </div>

      {/* Title */}
      <h2
        className="text-[19px] font-bold tracking-tight leading-snug text-[#111110] mb-3 group-hover:text-red-700 transition-colors line-clamp-2"
        style={{ fontFamily: "'Fraunces', serif" }}
      >
        {job.title}
      </h2>

      {/* Description */}
      <p className="text-[13.5px] leading-[1.75] text-stone-500 font-light line-clamp-3 mb-5 flex-1">
        {job.description}
      </p>

      {/* Skills */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full text-[11.5px] font-medium"
            >
              {skill}
            </span>
          ))}
          {skills.length > 3 && (
            <span className="px-2.5 py-1 bg-stone-100 text-stone-400 rounded-full text-[11.5px]">
              +{skills.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Budget + experience */}
      <div className="flex items-center justify-between pt-4 border-t border-stone-100 mb-5">
        <div>
          <p className="text-[11px] text-stone-400 uppercase tracking-wide mb-0.5">
            Budget
          </p>
          <p
            className="text-[17px] font-black tracking-tight text-red-700"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            MWK {job.budget.toLocaleString()}
          </p>
        </div>
        {job.experienceLevel && (
          <div className="text-right">
            <p className="text-[11px] text-stone-400 uppercase tracking-wide mb-0.5">
              Level
            </p>
            <p className="text-[13px] font-semibold text-stone-600">
              {job.experienceLevel}
            </p>
          </div>
        )}
      </div>

      {/* Client + CTA */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#111110] text-white flex items-center justify-center text-[11px] font-bold flex-shrink-0">
            {(job.client?.fullName ?? "C").charAt(0)}
          </div>
          <p className="text-[12.5px] text-stone-500 font-medium">
            {job.client?.fullName || "Client"}
          </p>
        </div>
        <Link
          href={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-[9px] text-[13px] font-semibold transition-all group-hover:gap-2.5"
        >
          Apply <ArrowRight size={13} strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
}

function JobCardList({ job }: { job: Job }) {
  const days = daysLeft(job.deadline);
  const skills =
    job.skillsRequired
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) ?? [];

  return (
    <div className="group bg-white border border-stone-200 rounded-[16px] px-6 py-5 hover:border-red-200 hover:shadow-sm transition-all flex items-start gap-5">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2.5 flex-wrap">
          <span className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-100 rounded-full text-[11.5px] font-semibold">
            {job.category}
          </span>
          {job.experienceLevel && (
            <span className="px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full text-[11.5px] font-medium">
              {job.experienceLevel}
            </span>
          )}
          {days <= 5 && days > 0 && (
            <span className="px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full text-[11px] font-semibold">
              Closing soon
            </span>
          )}
        </div>
        <h2
          className="text-[17px] font-bold tracking-tight text-[#111110] mb-1.5 group-hover:text-red-700 transition-colors"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {job.title}
        </h2>
        <p className="text-[13px] text-stone-500 font-light line-clamp-2 mb-3">
          {job.description}
        </p>
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full text-[11.5px]"
              >
                {skill}
              </span>
            ))}
            {skills.length > 4 && (
              <span className="px-2.5 py-1 bg-stone-100 text-stone-400 rounded-full text-[11.5px]">
                +{skills.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col items-end gap-4 flex-shrink-0">
        <div className="text-right">
          <p
            className="text-[18px] font-black tracking-tight text-red-700"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            MWK {job.budget.toLocaleString()}
          </p>
          <p className="text-[12px] text-stone-400 mt-0.5">
            {days <= 0 ? "Expired" : `${days} days left`}
          </p>
        </div>
        <Link
          href={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-[9px] text-[13px] font-semibold transition-all"
        >
          Apply <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All levels");
  const [sort, setSort] = useState("newest");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    getAllJobs()
      .then((data) => setJobs(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let out = [...jobs];

    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q) ||
          j.category.toLowerCase().includes(q) ||
          (j.skillsRequired ?? "").toLowerCase().includes(q),
      );
    }
    if (category !== "All") out = out.filter((j) => j.category === category);
    if (level !== "All levels")
      out = out.filter((j) => j.experienceLevel === level);
    if (minBudget) out = out.filter((j) => j.budget >= Number(minBudget));
    if (maxBudget) out = out.filter((j) => j.budget <= Number(maxBudget));

    out.sort((a, b) => {
      if (sort === "budget_high") return b.budget - a.budget;
      if (sort === "budget_low") return a.budget - b.budget;
      if (sort === "deadline")
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      return new Date(b.deadline).getTime() - new Date(a.deadline).getTime(); // newest
    });

    return out;
  }, [jobs, query, category, level, sort, minBudget, maxBudget]);

  const activeFilters = [
    category !== "All" && category,
    level !== "All levels" && level,
    minBudget && `Min MWK ${Number(minBudget).toLocaleString()}`,
    maxBudget && `Max MWK ${Number(maxBudget).toLocaleString()}`,
  ].filter(Boolean) as string[];

  const clearAll = () => {
    setQuery("");
    setCategory("All");
    setLevel("All levels");
    setMinBudget("");
    setMaxBudget("");
    setSort("newest");
  };

  return (
    <DashboardShell title="" subtitle="">
      <main
        className="min-h-screen bg-[#f6f3ef]"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* ── Header ───────────────────────────────────────────── */}
        <header className="sticky top-0 z-30 bg-[#f9f7f4]/90 border-b border-stone-200 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 h-[64px] flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
              <span
                className="text-[20px] font-bold tracking-tight text-[#111110]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Gig<span className="text-red-700">Malawi</span>
              </span>
            </Link>

            {/* Inline search */}
            <div className="flex-1 max-w-md hidden sm:flex items-center gap-2 bg-white border border-stone-200 rounded-[10px] px-3 py-2">
              <Search size={15} className="text-stone-400 flex-shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jobs, skills, categories…"
                className="flex-1 text-[13.5px] bg-transparent outline-none placeholder-stone-400 text-stone-700"
              />
              {query && (
                <button onClick={() => setQuery("")}>
                  <X size={14} className="text-stone-400" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-[10px] border border-stone-200 bg-white text-[13.5px] font-medium text-stone-600 hover:bg-stone-50 transition-all"
              >
                Dashboard
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 rounded-[10px] bg-red-700 hover:bg-red-800 text-white text-[13.5px] font-semibold transition-all"
              >
                Sign in
              </Link>
            </div>
          </div>
        </header>

        {/* ── Hero bar ─────────────────────────────────────────── */}
        <div className="bg-[#111110] px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-red-500 mb-4">
              <span className="w-5 h-px bg-red-500" />
              Opportunity board
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <h1
                className="text-[clamp(30px,4vw,52px)] font-black tracking-[-2.5px] leading-[1.04] text-white"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Premium freelance jobs
                <br />
                <em className="text-red-500 italic">across Malawi.</em>
              </h1>
              <div className="flex items-center gap-6 text-white/40 text-[13px] flex-shrink-0">
                <div>
                  <p
                    className="text-[28px] font-black tracking-[-1px] text-white leading-none"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {jobs.length}
                  </p>
                  <p className="text-[12px]">open jobs</p>
                </div>
                <div>
                  <p
                    className="text-[28px] font-black tracking-[-1px] text-white leading-none"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    500+
                  </p>
                  <p className="text-[12px]">freelancers</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* ── Toolbar ──────────────────────────────────────── */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {/* Mobile search */}
            <div className="sm:hidden flex-1 flex items-center gap-2 bg-white border border-stone-200 rounded-[10px] px-3 py-2.5">
              <Search size={15} className="text-stone-400 flex-shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jobs…"
                className="flex-1 text-[13.5px] bg-transparent outline-none placeholder-stone-400"
              />
            </div>

            {/* Category scroll */}
            <div className="flex-1 flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-medium border transition-all ${
                    category === cat
                      ? "bg-red-700 text-white border-red-700"
                      : "bg-white text-stone-600 border-stone-200 hover:border-stone-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Filters toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-[10px] border text-[13px] font-medium transition-all ${
                filtersOpen || activeFilters.length > 0
                  ? "bg-red-50 border-red-300 text-red-700"
                  : "bg-white border-stone-200 text-stone-600 hover:border-stone-300"
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilters.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-red-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {activeFilters.length}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="flex-shrink-0 relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 bg-white border border-stone-200 rounded-[10px] text-[13px] text-stone-600 outline-none cursor-pointer hover:border-stone-300 transition-all"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.val} value={o.val}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ArrowUpDown
                size={12}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
              />
            </div>

            {/* View toggle */}
            <div className="flex-shrink-0 flex items-center bg-white border border-stone-200 rounded-[10px] p-1">
              <button
                onClick={() => setView("grid")}
                className={`p-1.5 rounded-[7px] transition-all ${view === "grid" ? "bg-stone-100 text-stone-800" : "text-stone-400 hover:text-stone-600"}`}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-1.5 rounded-[7px] transition-all ${view === "list" ? "bg-stone-100 text-stone-800" : "text-stone-400 hover:text-stone-600"}`}
              >
                <LayoutList size={15} />
              </button>
            </div>
          </div>

          {/* ── Advanced filters panel ───────────────────────── */}
          {filtersOpen && (
            <div className="bg-white border border-stone-200 rounded-[16px] p-5 mb-6 grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-stone-500 uppercase tracking-wide mb-2">
                  Experience level
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setLevel(lvl)}
                      className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-all ${
                        level === lvl
                          ? "bg-red-700 text-white border-red-700"
                          : "bg-white text-stone-600 border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-stone-500 uppercase tracking-wide mb-2">
                  Min budget (MWK)
                </label>
                <input
                  type="number"
                  value={minBudget}
                  onChange={(e) => setMinBudget(e.target.value)}
                  placeholder="e.g. 100000"
                  className="w-full border border-stone-200 rounded-[10px] px-3 py-2.5 text-[13.5px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-stone-500 uppercase tracking-wide mb-2">
                  Max budget (MWK)
                </label>
                <input
                  type="number"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  placeholder="e.g. 1000000"
                  className="w-full border border-stone-200 rounded-[10px] px-3 py-2.5 text-[13.5px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"
                />
              </div>
            </div>
          )}

          {/* ── Active filter tags ────────────────────────────── */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="text-[12.5px] text-stone-400 font-medium">
                Active filters:
              </span>
              {activeFilters.map((f) => (
                <span
                  key={f}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-200 rounded-full text-[12.5px] text-red-700 font-medium"
                >
                  {f}
                  <button onClick={clearAll}>
                    <X size={11} />
                  </button>
                </span>
              ))}
              <button
                onClick={clearAll}
                className="text-[12.5px] text-stone-400 hover:text-red-700 underline underline-offset-2 transition-colors ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* ── Results count ─────────────────────────────────── */}
          <div className="flex items-center justify-between mb-5">
            <p className="text-[13.5px] text-stone-500">
              Showing{" "}
              <span className="font-semibold text-[#111110]">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "job" : "jobs"}
              {query && (
                <span>
                  {" "}
                  for "<span className="text-red-700">{query}</span>"
                </span>
              )}
            </p>
            {filtered.length !== jobs.length && (
              <button
                onClick={clearAll}
                className="text-[13px] text-red-700 font-medium hover:text-red-800 transition-colors"
              >
                Show all {jobs.length} jobs
              </button>
            )}
          </div>

          {/* ── Content ──────────────────────────────────────── */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-10 h-10 rounded-full border-4 border-red-100 border-t-red-700 animate-spin mb-4" />
              <p className="text-stone-500 text-[14px]">
                Loading opportunities…
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-[24px] flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-14 h-14 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400 mb-5">
                <Briefcase size={24} />
              </div>
              <h3
                className="text-[20px] font-black tracking-tight text-[#111110] mb-2"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {jobs.length === 0
                  ? "No jobs yet"
                  : "No jobs match your filters"}
              </h3>
              <p className="text-[14px] text-stone-500 font-light max-w-sm mb-6">
                {jobs.length === 0
                  ? "Jobs posted by clients will appear here. Check back soon."
                  : "Try adjusting your search or filters to find more opportunities."}
              </p>
              {activeFilters.length > 0 && (
                <button
                  onClick={clearAll}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-[10px] text-[14px] font-semibold transition-all"
                >
                  Clear all filters
                </button>
              )}
            </div>
          ) : view === "grid" ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((job) => (
                <JobCardGrid key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((job) => (
                <JobCardList key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </main>
    </DashboardShell>
  );
}
