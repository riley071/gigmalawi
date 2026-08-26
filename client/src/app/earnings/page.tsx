"use client";

import Link from "next/link";
import DashboardShell from "../dashboard/DashboardShell";

export default function EarningsPage() {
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
            Earnings
          </p>
          <h1
            className="text-[clamp(30px,4vw,48px)] leading-[1.04] tracking-[-2px] font-black text-[#111110]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Earnings overview
          </h1>

          <div className="mt-8 rounded-[28px] border border-stone-200 bg-white p-8">
            <p className="text-[15px] leading-[1.8] text-stone-600">
              This page is connected and ready. Once payment endpoints are
              added, this can show real freelancer earnings and payout history.
            </p>
          </div>
        </section>
      </main>
    </DashboardShell>
  );
}
