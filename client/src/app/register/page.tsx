"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "" as "FREELANCER" | "CLIENT" | "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.role) {
      setIsSuccess(false);
      setMessage("Please select whether you're a freelancer or a client.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const data = await registerUser(formData);
      if (data.message === "User registered successfully") {
        setIsSuccess(true);
        setMessage("Account created! Redirecting to login...");
        setTimeout(() => router.push("/login"), 1500);
      } else {
        setIsSuccess(false);
        setMessage(data.message || "Registration failed. Please try again.");
      }
    } catch {
      setIsSuccess(false);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="min-h-screen bg-[#f9f7f4] flex"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── Left dark panel ──────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[46%] bg-[#111110] flex-col justify-between p-12 relative overflow-hidden flex-shrink-0">
        <div className="pointer-events-none absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full bg-red-700/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 w-[400px] h-[400px] rounded-full bg-red-700/[0.08]" />

        <Link href="/" className="flex items-center gap-2.5 relative z-10">
          <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
          <span
            className="text-[22px] font-bold tracking-tight text-white"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Gig<span className="text-red-600">Malawi</span>
          </span>
        </Link>

        <div className="relative z-10">
          <h2
            className="text-[clamp(32px,3.5vw,46px)] font-black leading-[1.08] tracking-[-2px] text-white mb-6"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Join Malawi's
            <br />
            premier freelance
            <br />
            <em className="text-red-600 italic">marketplace.</em>
          </h2>
          <p className="text-[15px] leading-[1.75] text-white/45 font-light max-w-[340px]">
            Connect with top businesses and startups, work on real projects, and
            grow your career — all on one secure platform.
          </p>
          <div className="mt-10 flex flex-col gap-3">
            {[
              "500+ verified freelancers on the platform",
              "Secure escrow payments — always protected",
              "Free to join, no hidden fees",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-red-700/20 border border-red-700/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="#f87171"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[13.5px] text-white/40 font-light leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 border-t border-white/8 pt-8">
          <p className="text-[14px] text-white/35 font-light leading-relaxed italic">
            "The best place to find and hire skilled Malawian professionals."
          </p>
          <p className="text-[12.5px] text-white/20 mt-2">
            — Tendai Mwale, Shire Ventures
          </p>
        </div>
      </div>

      {/* ── Right form panel ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-16 overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-10 lg:hidden">
          <span className="w-2 h-2 rounded-full bg-red-700" />
          <span
            className="text-[20px] font-bold tracking-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Gig<span className="text-red-700">Malawi</span>
          </span>
        </Link>

        <div className="w-full max-w-[440px]">
          <div className="mb-8">
            <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.13em] uppercase text-red-700 mb-3">
              <span className="w-5 h-px bg-red-700 flex-shrink-0" />
              Create account
            </p>
            <h1
              className="text-[clamp(28px,3vw,36px)] font-black tracking-[-1.2px] leading-[1.1] text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Get started
              <br />
              for free
            </h1>
            <p className="text-[14.5px] text-stone-400 font-light mt-3">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-red-700 font-medium hover:text-red-800 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* ── ROLE SELECTOR ──────────────────────────────── */}
          <div className="mb-7">
            <p className="text-[13px] font-semibold text-[#111110] mb-3">
              I am joining as a…
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  val: "FREELANCER" as const,
                  label: "Freelancer",
                  sub: "I want to find work & earn",
                  Icon: Briefcase,
                },
                {
                  val: "CLIENT" as const,
                  label: "Client",
                  sub: "I want to hire talent",
                  Icon: Building2,
                },
              ].map(({ val, label, sub, Icon }) => {
                const selected = formData.role === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: val })}
                    className={`relative flex flex-col items-start gap-3 p-4 rounded-[14px] border-2 text-left transition-all ${
                      selected
                        ? "border-red-700 bg-red-50 shadow-[0_0_0_4px_rgba(185,28,28,0.08)]"
                        : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50"
                    }`}
                  >
                    {/* Radio dot */}
                    <span
                      className={`absolute top-3.5 right-3.5 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                        selected
                          ? "border-red-700 bg-red-700"
                          : "border-stone-300 bg-white"
                      }`}
                    >
                      {selected && (
                        <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                          <path
                            d="M1.5 4.5l2.2 2.2 3.8-3.8"
                            stroke="white"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>

                    {/* Icon */}
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        selected ? "bg-red-100" : "bg-stone-100"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={selected ? "text-red-700" : "text-stone-400"}
                      />
                    </span>

                    <div>
                      <p
                        className={`text-[14.5px] font-bold tracking-tight transition-colors ${selected ? "text-[#111110]" : "text-stone-500"}`}
                      >
                        {label}
                      </p>
                      <p
                        className={`text-[12px] mt-0.5 leading-snug transition-colors ${selected ? "text-stone-500" : "text-stone-400"}`}
                      >
                        {sub}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── FORM FIELDS ──────────────────────────────────── */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                Full name
              </label>
              <input
                type="text"
                name="fullName"
                placeholder="e.g. Chisomo Banda"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                Email address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
              />
            </div>

            {message && (
              <div
                className={`flex items-start gap-2.5 px-4 py-3 rounded-[10px] text-[13.5px] ${
                  isSuccess
                    ? "bg-green-50 border border-green-200 text-green-700"
                    : "bg-red-50 border border-red-200 text-red-700"
                }`}
              >
                {isSuccess ? (
                  <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                )}
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-1 py-3.5 bg-red-700 hover:bg-red-800 disabled:bg-red-400 text-white rounded-[10px] text-[15px] font-semibold tracking-tight transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-[12px] text-stone-400 leading-relaxed">
            By registering you agree to our{" "}
            <Link
              href="/terms"
              className="text-stone-500 underline underline-offset-2 hover:text-stone-700"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-stone-500 underline underline-offset-2 hover:text-stone-700"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
