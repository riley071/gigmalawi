"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getProfile } from "@/lib/api";
import DashboardShell from "../../app/dashboard/DashboardShell";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  User,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Zap,
  Building2,
  Mail,
  BadgeCheck,
  Clock,
  Users,
} from "lucide-react";

type UserProfile = {
  id?: string;
  fullName: string;
  email: string;
  role: string;
  freelancerProfile?: {
    bio?: string | null;
    skills?: string | null;
    hourlyRate?: number | null;
    availability?: boolean | null;
    verificationStatus?: string | null;
  } | null;
  clientProfile?: {
    companyName?: string | null;
    companyDescription?: string | null;
    location?: string | null;
  } | null;
};

function Avatar({ name, size = "lg" }: { name: string; size?: "sm" | "lg" }) {
  const colors = [
    "bg-red-700",
    "bg-stone-700",
    "bg-amber-600",
    "bg-emerald-700",
    "bg-blue-700",
    "bg-violet-700",
  ];
  const color = colors[name.charCodeAt(0) % colors.length];
  const dim = size === "lg" ? "w-14 h-14 text-[20px]" : "w-9 h-9 text-[13px]";
  return (
    <div
      className={`${dim} ${color} rounded-full text-white flex items-center justify-center font-bold flex-shrink-0`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function ProfileCompletionBar({ profile }: { profile: UserProfile }) {
  const checks = useMemo(() => {
    if (profile.role === "CLIENT") {
      return [
        { label: "Company name", done: !!profile.clientProfile?.companyName },
        { label: "Location", done: !!profile.clientProfile?.location },
        {
          label: "Description",
          done: !!profile.clientProfile?.companyDescription,
        },
      ];
    }
    return [
      { label: "Bio", done: !!profile.freelancerProfile?.bio },
      { label: "Skills", done: !!profile.freelancerProfile?.skills },
      { label: "Hourly rate", done: !!profile.freelancerProfile?.hourlyRate },
    ];
  }, [profile]);

  const done = checks.filter((c) => c.done).length;
  const pct = Math.round((done / checks.length) * 100);
  const complete = pct === 100;

  return (
    <div className="rounded-[16px] border border-stone-200 bg-white p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {complete ? (
            <CheckCircle2 size={15} className="text-emerald-600" />
          ) : (
            <AlertCircle size={15} className="text-amber-500" />
          )}
          <p className="text-[12px] uppercase tracking-[0.14em] text-stone-400 font-bold">
            Profile completion
          </p>
        </div>
        <span
          className={`text-[13px] font-black ${complete ? "text-emerald-600" : "text-amber-600"}`}
        >
          {pct}%
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-stone-100 mb-4">
        <div
          className={`h-1.5 rounded-full transition-all duration-700 ${complete ? "bg-emerald-500" : "bg-amber-500"}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="space-y-2">
        {checks.map((c) => (
          <div key={c.label} className="flex items-center gap-2.5">
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${c.done ? "bg-emerald-100" : "bg-stone-100"}`}
            >
              {c.done ? (
                <CheckCircle2 size={10} className="text-emerald-600" />
              ) : (
                <Clock size={10} className="text-stone-400" />
              )}
            </div>
            <span
              className={`text-[12.5px] font-medium ${c.done ? "text-stone-600 line-through decoration-stone-300" : "text-stone-500"}`}
            >
              {c.label}
            </span>
          </div>
        ))}
      </div>

      {!complete && (
        <Link
          href="/profile"
          className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-red-700 hover:text-red-800 transition-colors"
        >
          Complete profile <ArrowRight size={12} />
        </Link>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const data = await getProfile(token);

        if (
          data.message === "No token, not authorized" ||
          data.message === "Not authorized, token failed"
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.push("/login");
          return;
        }

        if (data.role === "ADMIN") {
          router.push("/admin");
          return;
        }
        setProfile(data);
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const firstName = useMemo(() => {
    if (!profile?.fullName) return "there";
    return profile.fullName.split(" ")[0];
  }, [profile]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f6f3ef] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 rounded-full border-2 border-stone-200 border-t-red-700 animate-spin" />
          <p className="text-[13px] text-stone-400 font-medium">
            Loading your workspace…
          </p>
        </div>
      </main>
    );
  }

  if (!profile) return null;

  const isClient = profile.role === "CLIENT";
  const isFreelancer = profile.role === "FREELANCER";

  const clientActions = [
    {
      href: "/jobs/new",
      label: "Post a new job",
      icon: <Briefcase size={14} />,
      primary: true,
    },
    {
      href: "/my-jobs",
      label: "My jobs",
      icon: <FileText size={14} />,
      primary: false,
    },
    {
      href: "/freelancers",
      label: "Find talent",
      icon: <Users size={14} />,
      primary: false,
    },
    {
      href: "/contracts",
      label: "Contracts",
      icon: <FileText size={14} />,
      primary: false,
    },
    {
      href: "/profile",
      label: "Edit profile",
      icon: <User size={14} />,
      primary: false,
    },
  ];

  const freelancerActions = [
    {
      href: "/jobs",
      label: "Browse jobs",
      icon: <Briefcase size={14} />,
      primary: true,
    },
    {
      href: "/proposals",
      label: "My proposals",
      icon: <FileText size={14} />,
      primary: false,
    },
    {
      href: "/contracts",
      label: "Contracts",
      icon: <FileText size={14} />,
      primary: false,
    },
    {
      href: "/profile",
      label: "Edit profile",
      icon: <User size={14} />,
      primary: false,
    },
  ];

  const actions = isClient ? clientActions : freelancerActions;

  return (
    <DashboardShell
      role={profile.role}
      title={`Welcome back, ${firstName}.`}
      subtitle="Manage your jobs, proposals, contracts, and platform activity."
    >
      {/* Hero greeting card */}
      <div className="relative overflow-hidden rounded-[24px] bg-[#111110] text-white p-8 mb-6">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-red-700/10 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-32 h-32 rounded-full bg-white/5 translate-y-1/2 pointer-events-none" />

        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Avatar name={profile.fullName} size="lg" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-red-400 font-bold mb-1">
                {isClient ? "Client workspace" : "Freelancer workspace"}
              </p>
              <h2
                className="text-[26px] font-black tracking-[-1px] leading-tight"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {profile.fullName}
              </h2>
              <p className="text-[13px] text-white/50 mt-0.5">
                {profile.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {actions.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className={`inline-flex items-center gap-2 rounded-[10px] px-4 py-2.5 text-[13px] font-semibold transition-all ${
                  a.primary
                    ? "bg-red-700 hover:bg-red-800 text-white"
                    : "bg-white/10 hover:bg-white/20 text-white border border-white/10"
                }`}
              >
                {a.icon}
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Left col — info + profile */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          {/* Account info card */}
          <div className="rounded-[20px] border border-stone-200 bg-white p-6">
            <p className="text-[11px] uppercase tracking-[0.14em] text-stone-400 font-bold mb-4">
              Account overview
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-[8px] bg-stone-100 flex items-center justify-center flex-shrink-0">
                  <User size={13} className="text-stone-500" />
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold">
                    Full name
                  </p>
                  <p className="text-[14px] font-semibold text-[#111110] mt-0.5">
                    {profile.fullName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-[8px] bg-stone-100 flex items-center justify-center flex-shrink-0">
                  <Mail size={13} className="text-stone-500" />
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold">
                    Email
                  </p>
                  <p className="text-[13.5px] text-stone-600 mt-0.5 break-all">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-[8px] bg-stone-100 flex items-center justify-center flex-shrink-0">
                  <Zap size={13} className="text-stone-500" />
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold">
                    Role
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-[11px] font-bold">
                    {profile.role}
                  </span>
                </div>
              </div>

              {isFreelancer &&
                profile.freelancerProfile?.verificationStatus && (
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-[8px] bg-stone-100 flex items-center justify-center flex-shrink-0">
                      <BadgeCheck size={13} className="text-stone-500" />
                    </div>
                    <div>
                      <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold">
                        Verification
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${
                          profile.freelancerProfile.verificationStatus ===
                          "VERIFIED"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : "bg-amber-50 border-amber-200 text-amber-700"
                        }`}
                      >
                        {profile.freelancerProfile.verificationStatus}
                      </span>
                    </div>
                  </div>
                )}

              {isClient && profile.clientProfile?.companyName && (
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-[8px] bg-stone-100 flex items-center justify-center flex-shrink-0">
                    <Building2 size={13} className="text-stone-500" />
                  </div>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold">
                      Company
                    </p>
                    <p className="text-[14px] font-semibold text-[#111110] mt-0.5">
                      {profile.clientProfile.companyName}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Profile completion */}
          <ProfileCompletionBar profile={profile} />
        </div>

        {/* Right col — role-specific cards */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          {/* Role summary card */}
          <div className="rounded-[20px] border border-stone-200 bg-white p-6">
            <p className="text-[11px] uppercase tracking-[0.14em] text-stone-400 font-bold mb-1">
              What you can do
            </p>
            <h3
              className="text-[22px] font-black tracking-[-0.8px] text-[#111110] mb-3"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {isClient
                ? "Hire the best talent in Malawi."
                : "Land your next great gig."}
            </h3>
            <p className="text-[13.5px] leading-[1.8] text-stone-500">
              {isClient
                ? "Post job listings, review proposals from verified freelancers, create contracts, and manage your projects — all in one place."
                : "Discover job opportunities, submit compelling proposals, get hired, and grow your freelance reputation on GigMalawi."}
            </p>
          </div>

          {/* Quick-action grid */}
          <div className="grid grid-cols-2 gap-4">
            {actions.map((a, i) => (
              <Link
                key={a.href}
                href={a.href}
                className={`group rounded-[18px] border p-5 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 ${
                  i === 0
                    ? "border-red-200 bg-red-50 hover:bg-red-100/60 col-span-2"
                    : "border-stone-200 bg-white hover:border-stone-300"
                }`}
              >
                <div
                  className={`flex items-center justify-between ${i === 0 ? "" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-[10px] flex items-center justify-center mb-3 ${
                      i === 0
                        ? "bg-red-700 text-white"
                        : "bg-stone-100 text-stone-500 group-hover:bg-stone-200"
                    } transition-colors`}
                  >
                    {a.icon}
                  </div>
                  <ArrowRight
                    size={14}
                    className={`${i === 0 ? "text-red-400" : "text-stone-300"} group-hover:translate-x-0.5 transition-transform`}
                  />
                </div>
                <p
                  className={`text-[14px] font-bold tracking-tight ${i === 0 ? "text-red-800" : "text-[#111110]"}`}
                >
                  {a.label}
                </p>
                <p
                  className={`mt-0.5 text-[12px] ${i === 0 ? "text-red-600/70" : "text-stone-400"}`}
                >
                  {i === 0
                    ? isClient
                      ? "Create a new opportunity"
                      : "Find your next project"
                    : isClient
                      ? [
                          "",
                          "Manage your listings",
                          "View active agreements",
                          "Update your info",
                        ][i]
                      : [
                          "",
                          "Track your submissions",
                          "View active agreements",
                          "Improve your visibility",
                        ][i]}
                </p>
              </Link>
            ))}
          </div>

          {/* Freelancer-specific: skills & rate */}
          {isFreelancer && (
            <div className="rounded-[20px] border border-stone-200 bg-white p-6">
              <p className="text-[11px] uppercase tracking-[0.14em] text-stone-400 font-bold mb-4">
                Freelancer snapshot
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[12px] bg-[#f6f3ef] p-4">
                  <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold mb-2">
                    Skills
                  </p>
                  {profile.freelancerProfile?.skills ? (
                    <div className="flex flex-wrap gap-1.5">
                      {profile.freelancerProfile.skills
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                        .slice(0, 5)
                        .map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-full bg-white border border-stone-200 text-[11px] font-medium text-stone-600"
                          >
                            {s}
                          </span>
                        ))}
                    </div>
                  ) : (
                    <p className="text-[12.5px] text-stone-400">
                      Not added yet
                    </p>
                  )}
                </div>
                <div className="rounded-[12px] bg-[#f6f3ef] p-4">
                  <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold mb-1">
                    Hourly rate
                  </p>
                  <p
                    className="text-[22px] font-black text-[#111110] tracking-tight"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {profile.freelancerProfile?.hourlyRate
                      ? `MWK ${profile.freelancerProfile.hourlyRate.toLocaleString()}`
                      : "—"}
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">per hour</p>
                </div>
                <div className="col-span-2 rounded-[12px] bg-[#f6f3ef] p-4">
                  <p className="text-[10.5px] uppercase tracking-wide text-stone-400 font-bold mb-1">
                    Availability
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold ${
                      profile.freelancerProfile?.availability
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-stone-100 border-stone-200 text-stone-500"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${profile.freelancerProfile?.availability ? "bg-emerald-500 animate-pulse" : "bg-stone-400"}`}
                    />
                    {profile.freelancerProfile?.availability
                      ? "Available for work"
                      : "Not available"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Client-specific: company info */}
          {isClient && profile.clientProfile?.companyDescription && (
            <div className="rounded-[20px] border border-stone-200 bg-white p-6">
              <p className="text-[11px] uppercase tracking-[0.14em] text-stone-400 font-bold mb-2">
                Company overview
              </p>
              <p className="text-[13.5px] leading-[1.8] text-stone-500">
                {profile.clientProfile.companyDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
