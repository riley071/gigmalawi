"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import {
  getAdminContracts,
  getAdminJobs,
  getAdminUsers,
  getPendingFreelancerVerifications,
} from "@/lib/api";
import useAdminAccess from "@/hooks/useAdminAccess";
import Link from "next/link";
import {
  Users,
  Briefcase,
  FileText,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

type StatCardProps = {
  label: string;
  value: number;
  icon: React.ReactNode;
  accent?: string;
  loading: boolean;
};

function StatCard({
  label,
  value,
  icon,
  accent = "bg-stone-100 text-stone-500",
  loading,
}: StatCardProps) {
  return (
    <div className="rounded-[20px] border border-stone-200 bg-white p-6 flex flex-col gap-4 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-[0.16em] text-stone-400 font-bold">
          {label}
        </p>
        <span
          className={`w-8 h-8 rounded-[10px] ${accent} flex items-center justify-center`}
        >
          {icon}
        </span>
      </div>
      {loading ? (
        <div className="h-9 w-16 rounded-lg bg-stone-100 animate-pulse" />
      ) : (
        <p
          className="text-[38px] font-black tracking-[-2px] text-[#111110] leading-none"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {value.toLocaleString()}
        </p>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  const { loading: authLoading } = useAdminAccess();
  const [statsLoading, setStatsLoading] = useState(true);

  const [stats, setStats] = useState({
    users: 0,
    jobs: 0,
    contracts: 0,
    pendingVerifications: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      setStatsLoading(true);
      try {
        const [users, jobs, contracts, verifications] = await Promise.all([
          getAdminUsers(token),
          getAdminJobs(token),
          getAdminContracts(token),
          getPendingFreelancerVerifications(token),
        ]);

        setStats({
          users: Array.isArray(users) ? users.length : 0,
          jobs: Array.isArray(jobs) ? jobs.length : 0,
          contracts: Array.isArray(contracts) ? contracts.length : 0,
          pendingVerifications: Array.isArray(verifications)
            ? verifications.length
            : 0,
        });
      } finally {
        setStatsLoading(false);
      }
    };

    if (!authLoading) loadStats();
  }, [authLoading]);

  if (authLoading) {
    return (
      <main className="min-h-screen bg-[#f6f3ef] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-stone-300 border-t-red-700 animate-spin" />
          <p className="text-[13px] text-stone-400 font-medium">
            Loading admin panel…
          </p>
        </div>
      </main>
    );
  }

  return (
    <AdminShell
      title="Admin Overview"
      subtitle="Monitor users, jobs, contracts, and verification workflow."
    >
      {/* Alert banner if pending verifications */}
      {!statsLoading && stats.pendingVerifications > 0 && (
        <Link
          href="/admin/verifications"
          className="mb-6 flex items-center justify-between gap-4 rounded-[14px] bg-amber-50 border border-amber-200 px-5 py-3.5 hover:bg-amber-100 transition-colors"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert size={16} className="text-amber-600 flex-shrink-0" />
            <p className="text-[13.5px] font-semibold text-amber-800">
              {stats.pendingVerifications} freelancer verification
              {stats.pendingVerifications !== 1 ? "s" : ""} awaiting review
            </p>
          </div>
          <span className="text-[12px] font-bold text-amber-700 flex items-center gap-1">
            Review now <ArrowRight size={12} />
          </span>
        </Link>
      )}

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={stats.users}
          icon={<Users size={15} />}
          accent="bg-blue-50 text-blue-600"
          loading={statsLoading}
        />
        <StatCard
          label="Jobs posted"
          value={stats.jobs}
          icon={<Briefcase size={15} />}
          accent="bg-violet-50 text-violet-600"
          loading={statsLoading}
        />
        <StatCard
          label="Contracts"
          value={stats.contracts}
          icon={<FileText size={15} />}
          accent="bg-emerald-50 text-emerald-600"
          loading={statsLoading}
        />
        <StatCard
          label="Pending verifications"
          value={stats.pendingVerifications}
          icon={<ShieldAlert size={15} />}
          accent={
            stats.pendingVerifications > 0
              ? "bg-amber-50 text-amber-600"
              : "bg-stone-100 text-stone-400"
          }
          loading={statsLoading}
        />
      </div>

      {/* Platform health bar */}
      {!statsLoading && stats.users > 0 && (
        <div className="mt-5 rounded-[16px] border border-stone-200 bg-white px-6 py-4 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2 text-[12.5px] text-stone-500">
            <TrendingUp size={14} className="text-emerald-600" />
            <span className="font-semibold text-[#111110]">
              Platform health
            </span>
          </div>
          <div className="flex-1 flex flex-wrap gap-6">
            <div className="text-[12.5px] text-stone-500">
              Jobs per user:{" "}
              <span className="font-bold text-[#111110]">
                {stats.users > 0 ? (stats.jobs / stats.users).toFixed(1) : "0"}
              </span>
            </div>
            <div className="text-[12.5px] text-stone-500">
              Contract rate:{" "}
              <span className="font-bold text-[#111110]">
                {stats.jobs > 0
                  ? `${Math.round((stats.contracts / stats.jobs) * 100)}%`
                  : "0%"}
              </span>
            </div>
            <div className="text-[12.5px] text-stone-500">
              Verification backlog:{" "}
              <span
                className={`font-bold ${
                  stats.pendingVerifications > 5
                    ? "text-red-600"
                    : stats.pendingVerifications > 0
                      ? "text-amber-600"
                      : "text-emerald-600"
                }`}
              >
                {stats.pendingVerifications === 0
                  ? "Clear"
                  : `${stats.pendingVerifications} pending`}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Action cards */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/verifications"
          className="group relative overflow-hidden rounded-[24px] bg-[#111110] text-white p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.2)] transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-red-700/10 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-red-400 font-bold">
                Priority workflow
              </p>
              {stats.pendingVerifications > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-red-700 text-white text-[11px] font-bold">
                  {stats.pendingVerifications} pending
                </span>
              )}
            </div>
            <h2
              className="text-[28px] leading-[1.06] tracking-[-1.5px] font-black"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Review verifications
            </h2>
            <p className="mt-3 text-[13.5px] leading-[1.75] text-white/50">
              Approve credible freelancer profiles and improve trust across the
              platform.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-white/80 group-hover:text-white transition-colors">
              Go to queue{" "}
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </Link>

        <div className="grid gap-4">
          <Link
            href="/admin/users"
            className="group rounded-[20px] border border-stone-200 bg-white p-6 hover:border-stone-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-stone-400 font-bold">
                User management
              </p>
              <Users
                size={14}
                className="text-stone-300 group-hover:text-stone-500 transition-colors"
              />
            </div>
            <h2
              className="text-[20px] tracking-[-0.8px] font-black text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Manage accounts
            </h2>
            <p className="mt-1.5 text-[13px] leading-[1.7] text-stone-400">
              Review users, monitor status, and suspend problematic accounts.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-stone-400 group-hover:text-[#111110] transition-colors">
              View users{" "}
              <ArrowRight
                size={12}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/admin/jobs"
              className="group rounded-[20px] border border-stone-200 bg-white p-5 hover:border-stone-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-300"
            >
              <Briefcase
                size={14}
                className="text-stone-300 group-hover:text-violet-500 transition-colors mb-3"
              />
              <h3 className="text-[15px] font-bold text-[#111110] tracking-tight">
                Jobs
              </h3>
              <p className="mt-1 text-[12px] text-stone-400">
                Browse all postings
              </p>
              <div className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-stone-400 group-hover:text-[#111110] transition-colors">
                View <ArrowRight size={11} />
              </div>
            </Link>

            <Link
              href="/admin/contracts"
              className="group rounded-[20px] border border-stone-200 bg-white p-5 hover:border-stone-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-300"
            >
              <FileText
                size={14}
                className="text-stone-300 group-hover:text-emerald-500 transition-colors mb-3"
              />
              <h3 className="text-[15px] font-bold text-[#111110] tracking-tight">
                Contracts
              </h3>
              <p className="mt-1 text-[12px] text-stone-400">
                Active agreements
              </p>
              <div className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-stone-400 group-hover:text-[#111110] transition-colors">
                View <ArrowRight size={11} />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
