"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { getPendingFreelancerVerifications, getProfile } from "@/lib/api";
import Link from "next/link";
import {
  Clock,
  MapPin,
  Wrench,
  User,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type VerificationProfile = {
  id: string;
  professionalTitle?: string | null;
  skills?: string | null;
  location?: string | null;
  verificationStatus: string;
  verificationSubmittedAt?: string | null;
  user?: {
    id: string;
    fullName: string;
    email: string;
    status: string;
  };
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function Avatar({ name }: { name: string }) {
  const colors = [
    "bg-red-700",
    "bg-stone-700",
    "bg-amber-600",
    "bg-emerald-700",
    "bg-blue-700",
    "bg-violet-700",
  ];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div
      className={`w-10 h-10 rounded-full ${color} text-white flex items-center justify-center text-[14px] font-bold flex-shrink-0`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-[20px] border border-stone-200 bg-white p-6 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-stone-100" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 bg-stone-100 rounded w-1/3" />
          <div className="h-3 bg-stone-100 rounded w-1/2" />
        </div>
        <div className="h-6 w-20 bg-stone-100 rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-3 bg-stone-100 rounded w-3/4" />
        ))}
      </div>
      <div className="mt-5 h-9 bg-stone-100 rounded-[10px] w-36" />
    </div>
  );
}

export default function AdminVerificationsPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<VerificationProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPage = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const profile = await getProfile(token);
        if (profile.role !== "ADMIN") {
          router.push("/dashboard");
          return;
        }

        const pending = await getPendingFreelancerVerifications(token);
        setProfiles(Array.isArray(pending) ? pending : []);
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    loadPage();
  }, [router]);

  return (
    <AdminShell
      title="Verification Queue"
      subtitle="Review freelancer verification submissions and take action."
    >
      {/* Summary bar */}
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2.5 rounded-[12px] border border-stone-200 bg-white px-4 py-2.5">
          <AlertCircle size={15} className="text-amber-500" />
          <span className="text-[13px] font-semibold text-[#111110]">
            {loading ? "—" : profiles.length} pending
          </span>
          <span className="text-[12px] text-stone-400">
            verification{profiles.length !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-[12px] border border-stone-200 bg-white px-4 py-2.5">
          <CheckCircle2 size={15} className="text-emerald-600" />
          <span className="text-[13px] font-semibold text-stone-500">
            Review each to approve or reject
          </span>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : profiles.length === 0 ? (
        <div className="rounded-[20px] border border-stone-200 bg-white p-14 text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={24} className="text-emerald-600" />
          </div>
          <h3
            className="text-[20px] font-bold text-[#111110]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            All clear
          </h3>
          <p className="mt-2 text-[13.5px] text-stone-400">
            No pending verifications right now. Check back later.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {profiles.map((item, idx) => (
            <div
              key={item.id}
              className="group rounded-[20px] border border-stone-200 bg-white p-6 hover:border-stone-300 hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] transition-all duration-300"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                {/* Identity */}
                <div className="flex items-center gap-3">
                  <Avatar name={item.user?.fullName ?? "?"} />
                  <div>
                    <h2
                      className="text-[17px] font-bold tracking-tight text-[#111110] leading-tight"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {item.user?.fullName ?? "Unknown"}
                    </h2>
                    <p className="text-[12.5px] text-stone-400 mt-0.5">
                      {item.user?.email}
                    </p>
                  </div>
                </div>

                {/* Status + time */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {item.verificationSubmittedAt && (
                    <span className="flex items-center gap-1 text-[11.5px] text-stone-400 font-medium">
                      <Clock size={11} />
                      {timeAgo(item.verificationSubmittedAt)}
                    </span>
                  )}
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-bold text-amber-700 uppercase tracking-wide">
                    {item.verificationStatus}
                  </span>
                </div>
              </div>

              {/* Meta grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-start gap-2.5 rounded-[12px] bg-[#f6f3ef] px-3.5 py-3">
                  <User
                    size={13}
                    className="text-stone-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-stone-400 font-bold mb-0.5">
                      Title
                    </p>
                    <p className="text-[13px] font-semibold text-[#111110] leading-tight">
                      {item.professionalTitle || "Not set"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[12px] bg-[#f6f3ef] px-3.5 py-3">
                  <MapPin
                    size={13}
                    className="text-stone-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-stone-400 font-bold mb-0.5">
                      Location
                    </p>
                    <p className="text-[13px] font-semibold text-[#111110] leading-tight">
                      {item.location || "Not set"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[12px] bg-[#f6f3ef] px-3.5 py-3">
                  <Wrench
                    size={13}
                    className="text-stone-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-stone-400 font-bold mb-0.5">
                      Skills
                    </p>
                    <p className="text-[13px] font-semibold text-[#111110] leading-tight line-clamp-1">
                      {item.skills || "Not set"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skill chips */}
              {item.skills && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.skills
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .slice(0, 6)
                    .map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 text-[11px] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                </div>
              )}

              {/* Footer row */}
              <div className="mt-5 flex items-center justify-between gap-4 pt-4 border-t border-stone-100">
                <p className="text-[12px] text-stone-400">
                  User status:{" "}
                  <span
                    className={`font-semibold ${
                      item.user?.status === "ACTIVE"
                        ? "text-emerald-600"
                        : "text-stone-500"
                    }`}
                  >
                    {item.user?.status ?? "Unknown"}
                  </span>
                </p>

                <Link
                  href={`/admin/verifications/${item.id}`}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#111110] hover:bg-red-700 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-200"
                >
                  Review application
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
