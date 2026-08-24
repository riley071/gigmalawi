"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminJobs } from "@/lib/api";
import useAdminAccess from "@/hooks/useAdminAccess";
import {
  Briefcase,
  CalendarDays,
  User,
  FileText,
  Search,
  BadgeCheck,
  Clock,
  CircleDollarSign,
} from "lucide-react";

type AdminJob = {
  id: string;
  title: string;
  description: string;
  budget: number;
  category: string;
  deadline: string;
  status: string;
  createdAt: string;
  client?: {
    fullName: string;
    email: string;
  };
  _count?: {
    proposals: number;
  };
};

const STATUS_CONFIG: Record<string, string> = {
  OPEN: "bg-emerald-50 border-emerald-200 text-emerald-700",
  CLOSED: "bg-stone-100 border-stone-300 text-stone-500",
  IN_PROGRESS: "bg-blue-50 border-blue-200 text-blue-700",
  CANCELLED: "bg-red-50 border-red-200 text-red-700",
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

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  const days = Math.ceil(diff / 86400000);
  if (days < 0) return { label: "Expired", urgent: true };
  if (days === 0) return { label: "Due today", urgent: true };
  if (days <= 3) return { label: `${days}d left`, urgent: true };
  return { label: `${days}d left`, urgent: false };
}

function SkeletonCard() {
  return (
    <div className="rounded-[20px] border border-stone-200 bg-white p-6 animate-pulse">
      <div className="flex justify-between mb-4">
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-stone-100 rounded w-1/3" />
          <div className="h-3 bg-stone-100 rounded w-1/4" />
        </div>
        <div className="h-6 w-20 bg-stone-100 rounded-full" />
      </div>
      <div className="h-3 bg-stone-100 rounded w-full mb-2" />
      <div className="h-3 bg-stone-100 rounded w-4/5 mb-5" />
      <div className="grid grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-14 bg-stone-100 rounded-[10px]" />
        ))}
      </div>
    </div>
  );
}

export default function AdminJobsPage() {
  const { loading: authLoading } = useAdminAccess();
  const [jobs, setJobs] = useState<AdminJob[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const loadJobs = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      setJobsLoading(true);
      try {
        const data = await getAdminJobs(token);
        setJobs(Array.isArray(data) ? data : []);
      } finally {
        setJobsLoading(false);
      }
    };

    if (!authLoading) loadJobs();
  }, [authLoading]);

  if (authLoading) {
    return (
      <main className="min-h-screen bg-[#f6f3ef] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-stone-300 border-t-red-700 animate-spin" />
          <p className="text-[13px] text-stone-400 font-medium">Loading…</p>
        </div>
      </main>
    );
  }

  const statuses = ["All", ...Array.from(new Set(jobs.map((j) => j.status)))];

  const filtered = jobs.filter((job) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.client?.fullName.toLowerCase().includes(q) ||
      job.category.toLowerCase().includes(q);
    const matchesCategory =
      categoryFilter === "All" ||
      job.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesStatus = statusFilter === "All" || job.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Summary stats
  const totalBudget = filtered.reduce((sum, j) => sum + j.budget, 0);
  const totalProposals = filtered.reduce(
    (sum, j) => sum + (j._count?.proposals ?? 0),
    0,
  );
  const openJobs = filtered.filter((j) => j.status === "OPEN").length;

  return (
    <AdminShell
      title="Jobs"
      subtitle="Monitor all posted jobs and their proposal activity."
    >
      {/* Summary bar */}
      {!jobsLoading && jobs.length > 0 && (
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              label: "Total jobs",
              value: jobs.length,
              icon: <Briefcase size={13} />,
              color: "text-stone-500",
            },
            {
              label: "Open",
              value: openJobs,
              icon: <BadgeCheck size={13} />,
              color: "text-emerald-600",
            },
            {
              label: "Total proposals",
              value: totalProposals,
              icon: <FileText size={13} />,
              color: "text-blue-600",
            },
            {
              label: "Budget pool",
              value: `MWK ${totalBudget.toLocaleString()}`,
              icon: <CircleDollarSign size={13} />,
              color: "text-violet-600",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-[14px] border border-stone-200 bg-white px-4 py-3"
            >
              <div className={`flex items-center gap-1.5 ${s.color} mb-1`}>
                {s.icon}
                <p className="text-[10.5px] uppercase tracking-[0.12em] font-bold">
                  {s.label}
                </p>
              </div>
              <p
                className="text-[20px] font-black tracking-tight text-[#111110]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {s.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Search + filters */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-[10px] px-3 py-2 w-full sm:w-64">
          <Search size={14} className="text-stone-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search title, client, category…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-[13px] text-stone-700 placeholder-stone-400 outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-all ${
                categoryFilter === cat
                  ? "bg-[#111110] text-white border-[#111110]"
                  : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-all ${
                statusFilter === s
                  ? "bg-red-700 text-white border-red-700"
                  : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      {!jobsLoading && (
        <p className="text-[12px] text-stone-400 font-medium mb-4">
          Showing{" "}
          <span className="text-[#111110] font-bold">{filtered.length}</span>{" "}
          job{filtered.length !== 1 ? "s" : ""}
          {categoryFilter !== "All" && ` · ${categoryFilter}`}
          {statusFilter !== "All" && ` · ${statusFilter}`}
        </p>
      )}

      {/* Cards */}
      {jobsLoading ? (
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-[20px] border border-stone-200 bg-white p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-3">
            <Briefcase size={20} className="text-stone-400" />
          </div>
          <h3
            className="text-[18px] font-bold text-[#111110]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            No jobs found
          </h3>
          <p className="mt-1.5 text-[13px] text-stone-400">
            Try adjusting your search or filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((job) => {
            const statusClass =
              STATUS_CONFIG[job.status] ??
              "bg-stone-100 border-stone-200 text-stone-500";
            const deadline = daysUntil(job.deadline);

            return (
              <div
                key={job.id}
                className="group rounded-[20px] border border-stone-200 bg-white p-6 hover:border-stone-300 hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] transition-all duration-300"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2
                      className="text-[18px] font-bold tracking-tight text-[#111110] leading-tight"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {job.title}
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[12px] text-stone-400 font-medium">
                        {job.category}
                      </span>
                      <span className="text-stone-200">·</span>
                      <span className="text-[12px] text-stone-400">
                        Posted {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${statusClass}`}
                  >
                    {job.status}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 text-[13px] leading-[1.75] text-stone-500 line-clamp-2">
                  {job.description}
                </p>

                {/* Meta tiles */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="flex items-center gap-2 rounded-[10px] bg-[#f6f3ef] px-3 py-2.5">
                    <CircleDollarSign
                      size={12}
                      className="text-stone-400 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[9.5px] uppercase tracking-wide text-stone-400 font-bold">
                        Budget
                      </p>
                      <p className="text-[12px] font-bold text-[#111110]">
                        MWK {job.budget.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-[10px] bg-[#f6f3ef] px-3 py-2.5">
                    <CalendarDays
                      size={12}
                      className="text-stone-400 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[9.5px] uppercase tracking-wide text-stone-400 font-bold">
                        Deadline
                      </p>
                      <p
                        className={`text-[12px] font-bold ${deadline.urgent ? "text-red-600" : "text-[#111110]"}`}
                      >
                        {deadline.label}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-[10px] bg-[#f6f3ef] px-3 py-2.5">
                    <User size={12} className="text-stone-400 flex-shrink-0" />
                    <div>
                      <p className="text-[9.5px] uppercase tracking-wide text-stone-400 font-bold">
                        Client
                      </p>
                      <p className="text-[12px] font-bold text-[#111110] truncate">
                        {job.client?.fullName || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-[10px] bg-[#f6f3ef] px-3 py-2.5">
                    <FileText
                      size={12}
                      className="text-stone-400 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[9.5px] uppercase tracking-wide text-stone-400 font-bold">
                        Proposals
                      </p>
                      <p
                        className={`text-[12px] font-bold ${(job._count?.proposals ?? 0) > 0 ? "text-blue-600" : "text-stone-400"}`}
                      >
                        {job._count?.proposals ?? 0}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <p className="text-[12px] text-stone-400">
                    {job.client?.email || "—"}
                  </p>
                  {(job._count?.proposals ?? 0) > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold">
                      <Clock size={10} />
                      {job._count?.proposals} proposal
                      {(job._count?.proposals ?? 0) !== 1 ? "s" : ""} received
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminShell>
  );
}
