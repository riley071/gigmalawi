"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";
import Link from "next/link";
import { CheckCircle2, Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await loginUser(formData);

      if (data.token) {
        localStorage.setItem("token", data.token);

        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        setIsSuccess(true);
        setMessage("Welcome back! Redirecting...");

        setTimeout(() => {
          if (data.user?.role === "ADMIN") {
            router.push("/admin");
          } else {
            router.push("/dashboard");
          }
        }, 1200);
      } else {
        setIsSuccess(false);
        setMessage(data.message || "Invalid email or password.");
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
            Welcome
            <br />
            back to
            <br />
            <em className="text-red-600 italic">GigMalawi.</em>
          </h2>
          <p className="text-[15px] leading-[1.75] text-white/45 font-light max-w-[340px]">
            Your next opportunity is waiting. Sign in to browse jobs, manage
            contracts, and grow your freelance business.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { val: "500+", label: "Verified freelancers" },
              { val: "150+", label: "Active jobs" },
              { val: "98%", label: "Client satisfaction" },
              { val: "24/7", label: "Platform access" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/[0.04] border border-white/8 rounded-[14px] px-4 py-3.5"
              >
                <p
                  className="text-[22px] font-black tracking-[-1px] leading-none text-white mb-1"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {s.val}
                </p>
                <p className="text-[12px] text-white/30 font-light">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 border-t border-white/8 pt-8">
          <p className="text-[14px] text-white/35 font-light leading-relaxed italic">
            "GigMalawi gave our startup access to exceptional local talent we
            never knew existed."
          </p>
          <p className="text-[12.5px] text-white/20 mt-2">
            — Tendai Mwale, Shire Ventures
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-16">
        <Link href="/" className="flex items-center gap-2 mb-10 lg:hidden">
          <span className="w-2 h-2 rounded-full bg-red-700" />
          <span
            className="text-[20px] font-bold tracking-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Gig<span className="text-red-700">Malawi</span>
          </span>
        </Link>

        <div className="w-full max-w-[420px]">
          <div className="mb-10">
            <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.13em] uppercase text-red-700 mb-3">
              <span className="w-5 h-px bg-red-700 flex-shrink-0" />
              Sign in
            </p>
            <h1
              className="text-[clamp(28px,3vw,38px)] font-black tracking-[-1.5px] leading-[1.1] text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Welcome
              <br />
              back
            </h1>
            <p className="text-[14.5px] text-stone-400 font-light mt-3">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="text-red-700 font-medium hover:text-red-800 transition-colors"
              >
                Create one free
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[12.5px] font-semibold text-stone-500 tracking-wide">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[12.5px] text-red-700 font-medium hover:text-red-800 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 pr-12 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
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
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <span className="flex-1 h-px bg-stone-200" />
            <span className="text-[12px] text-stone-400 font-medium">or</span>
            <span className="flex-1 h-px bg-stone-200" />
          </div>

          <Link
            href="/register"
            className="w-full py-3.5 border border-stone-200 bg-white hover:bg-stone-50 hover:border-stone-300 rounded-[10px] text-[14.5px] font-medium text-stone-600 text-center flex items-center justify-center transition-all"
          >
            Create a new account
          </Link>

          <p className="mt-6 text-center text-[12px] text-stone-400 leading-relaxed">
            By signing in you agree to our{" "}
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
