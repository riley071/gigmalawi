"use client";

import Link from "next/link";
import DashboardShell from "../dashboard/DashboardShell";

export default function ProposalsPage() {
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  const isClient = user?.role === "CLIENT";

  return (
    <DashboardShell title="" subtitle="">
      <main
        className="min-h-screen bg-[#f6f3ef]"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <header className="border-b border-stone-200 bg-[#f9f7f4]">
          <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-700" />
              <span
                className="text-[22px] font-bold tracking-tight text-[#111110]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Gig<span className="text-red-700">Malawi</span>
              </span>
            </Link>

            <Link
              href="/dashboard"
              className="rounded-[10px] border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-[#111110]"
            >
              Dashboard
            </Link>
          </div>
        </header>

        <section className="mx-auto max-w-5xl px-6 py-10">
          <p className="text-[12px] uppercase tracking-[0.14em] text-red-700 font-semibold mb-3">
            Proposals
          </p>
          <h1
            className="text-[clamp(30px,4vw,48px)] leading-[1.04] tracking-[-2px] font-black text-[#111110]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {isClient ? "Review proposal flow" : "Track your proposal flow"}
          </h1>

          <div className="mt-8 rounded-[28px] border border-stone-200 bg-white p-8">
            {isClient ? (
              <>
                <p className="text-[15px] leading-[1.8] text-stone-600">
                  Proposal review currently happens from each job page. Open
                  your jobs, then review proposals for a specific job.
                </p>
                <Link
                  href="/my-jobs"
                  className="inline-block mt-6 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white"
                >
                  Go to my jobs
                </Link>
              </>
            ) : (
              <>
                <p className="text-[15px] leading-[1.8] text-stone-600">
                  Proposal submission is already functional from job detail
                  pages. Browse jobs and submit proposals from opportunities
                  that match your skills.
                </p>
                <Link
                  href="/jobs"
                  className="inline-block mt-6 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white"
                >
                  Browse jobs
                </Link>
              </>
            )}
          </div>
        </section>
      </main>
    </DashboardShell>
  );
}
