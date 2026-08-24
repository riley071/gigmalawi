// components/SiteLayout.tsx
// Shared nav + footer wrapper for all static pages

import Link from "next/link";
import { ReactNode } from "react";

const FOOTER_LINKS = {
  Platform: ["Browse Jobs", "Find Freelancers", "Post a Job", "How it Works"],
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

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="min-h-screen bg-[#f9f7f4] flex flex-col"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── Nav ─────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-[#f9f7f4]/92 border-b border-stone-200 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
            <span
              className="text-[22px] font-bold tracking-tight text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Gig<span className="text-red-700">Malawi</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-0.5">
            {["Browse Jobs", "Find Freelancers", "How it Works"].map((l) => (
              <Link
                key={l}
                href={FOOTER_HREFS[l] || "#"}
                className="px-4 py-2 rounded-lg text-[14px] text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-all"
              >
                {l}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-[14px] font-medium text-stone-600 hover:bg-stone-100 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-lg text-[14px] font-semibold transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Page content ────────────────────────────────────── */}
      <main className="flex-1">{children}</main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="bg-[#111110] px-6 pt-16 pb-8 mt-auto">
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
              <p className="text-[13.5px] text-white/35 font-light leading-relaxed max-w-[220px]">
                Malawi's premier platform connecting freelancers with clients
                for real, paid work.
              </p>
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
                        href={FOOTER_HREFS[link] || "#"}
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
    </div>
  );
}
