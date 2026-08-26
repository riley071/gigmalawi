"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { createProposal, getJobById } from "@/lib/api";
import DashboardShell from "../../dashboard/DashboardShell";
import {
  ArrowLeft,
  Banknote,
  Calendar,
  Briefcase,
  Tag,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Star,
  Shield,
  Users,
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

export default function JobDetailsPage() {
  const params = useParams();
  const jobId = params.id as string;

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState("");
  const [bidAmount, setBidAmount] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [proposalDone, setProposalDone] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUserRole(JSON.parse(stored).role);
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (!jobId) return;
    getJobById(jobId)
      .then((data) => setJob(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleSubmitProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    if (!token || !user) {
      setIsSuccess(false);
      setMessage("Please log in to submit a proposal.");
      setSubmitting(false);
      return;
    }
    if (JSON.parse(user).role !== "FREELANCER") {
      setIsSuccess(false);
      setMessage("Only freelancers can submit proposals.");
      setSubmitting(false);
      return;
    }
    try {
      const data = await createProposal(token, {
        jobId,
        coverLetter,
        bidAmount: Number(bidAmount),
        deliveryTime: Number(deliveryTime),
      });
      if (data.proposal) {
        setIsSuccess(true);
        setMessage("Proposal submitted successfully!");
        setProposalDone(true);
      } else {
        setIsSuccess(false);
        setMessage(data.message || "Failed to submit proposal.");
      }
    } catch {
      setIsSuccess(false);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const daysUntilDeadline = job
    ? Math.ceil(
        (new Date(job.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
      )
    : 0;

  if (loading)
    return (
      <div
        className="min-h-screen bg-[#f6f3ef] flex items-center justify-center"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-4 border-red-100 border-t-red-700 animate-spin mx-auto mb-4" />
          <p className="text-stone-500 text-[14px]">Loading job details…</p>
        </div>
      </div>
    );

  if (!job || (job as any).message)
    return (
      <div
        className="min-h-screen bg-[#f6f3ef] flex items-center justify-center"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="text-center">
          <p
            className="text-[18px] font-bold text-[#111110] mb-3"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Job not found
          </p>
          <Link
            href="/jobs"
            className="text-red-700 font-medium text-[14px] hover:text-red-800"
          >
            ← Browse all jobs
          </Link>
        </div>
      </div>
    );

  return (
    <DashboardShell title="" subtitle="">
      <main
        className="min-h-screen bg-[#f6f3ef]"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* ── Header ───────────────────────────────────────────── */}
        <header className="sticky top-0 z-30 bg-[#f9f7f4]/90 border-b border-stone-200 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 h-[64px] flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
              <span
                className="text-[20px] font-bold tracking-tight text-[#111110]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Gig<span className="text-red-700">Malawi</span>
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-stone-200 bg-white text-[13.5px] font-medium text-stone-600 hover:bg-stone-50 transition-all"
              >
                <ArrowLeft size={14} /> All jobs
              </Link>
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-[10px] bg-red-700 hover:bg-red-800 text-white text-[13.5px] font-semibold transition-all"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </header>

        {/* ── Breadcrumb ───────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-[12.5px] text-stone-400">
            <Link href="/jobs" className="hover:text-stone-600">
              Jobs
            </Link>
            <span className="mx-2">·</span>
            <span className="text-stone-600">{job.category}</span>
            <span className="mx-2">·</span>
            <span className="text-stone-800 font-medium truncate">
              {job.title}
            </span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-16 grid gap-8 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
          {/* ── LEFT: Job detail ─────────────────────────────── */}
          <div className="space-y-5">
            {/* Main card */}
            <div className="bg-white border border-stone-200 rounded-[24px] p-8">
              {/* Category + status */}
              <div className="flex items-center gap-2 mb-5">
                <span className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-100 rounded-full text-[12px] font-semibold">
                  {job.category}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-[12px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Open
                </span>
                {daysUntilDeadline > 0 && daysUntilDeadline <= 5 && (
                  <span className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-full text-[12px] font-semibold">
                    Closing soon
                  </span>
                )}
              </div>

              <h1
                className="text-[clamp(26px,3.5vw,42px)] font-black leading-[1.06] tracking-[-1.5px] text-[#111110] mb-6"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {job.title}
              </h1>

              {/* Key metrics strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 pb-8 border-b border-stone-100">
                {[
                  {
                    icon: <Banknote size={16} className="text-red-700" />,
                    label: "Budget",
                    value: `MWK ${job.budget.toLocaleString()}`,
                    highlight: true,
                  },
                  {
                    icon: <Calendar size={16} className="text-stone-500" />,
                    label: "Deadline",
                    value: new Date(job.deadline).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }),
                  },
                  {
                    icon: <Briefcase size={16} className="text-stone-500" />,
                    label: "Experience",
                    value: job.experienceLevel || "Any level",
                  },
                  {
                    icon: <Clock size={16} className="text-stone-500" />,
                    label: "Days left",
                    value:
                      daysUntilDeadline > 0
                        ? `${daysUntilDeadline} days`
                        : "Expired",
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    className={`rounded-[14px] p-4 ${m.highlight ? "bg-red-50 border border-red-100" : "bg-stone-50 border border-stone-100"}`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      {m.icon}
                      <p className="text-[11px] text-stone-400 uppercase tracking-wide font-medium">
                        {m.label}
                      </p>
                    </div>
                    <p
                      className={`text-[15px] font-bold tracking-tight ${m.highlight ? "text-red-700" : "text-[#111110]"}`}
                    >
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2
                  className="text-[15px] font-bold text-[#111110] mb-3"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  About this project
                </h2>
                <p className="text-[15px] leading-[1.85] text-stone-600 font-light whitespace-pre-line">
                  {job.description}
                </p>
              </div>

              {/* Skills */}
              {job.skillsRequired && (
                <div className="mb-8 pb-8 border-b border-stone-100">
                  <h2 className="text-[15px] font-bold text-[#111110] mb-3 flex items-center gap-2">
                    <Tag size={15} className="text-red-700" /> Skills required
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {job.skillsRequired
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                      .map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 bg-white border border-stone-200 rounded-full text-[13px] text-stone-600 font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                  </div>
                </div>
              )}

              {/* Client info */}
              {job.client && (
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#111110] text-white flex items-center justify-center font-bold text-[15px] flex-shrink-0">
                    {job.client.fullName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400 uppercase tracking-wide mb-0.5">
                      Posted by
                    </p>
                    <p className="text-[15px] font-semibold text-[#111110]">
                      {job.client.fullName}
                    </p>
                    <p className="text-[13px] text-stone-400">
                      {job.client.email}
                    </p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-full text-[12px] text-stone-500">
                    <Shield size={12} className="text-emerald-600" /> Verified
                    client
                  </div>
                </div>
              )}
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: <Shield size={16} className="text-emerald-600" />,
                  label: "Escrow protected",
                  desc: "Payment held safely",
                },
                {
                  icon: <Star size={16} className="text-amber-500" />,
                  label: "Verified client",
                  desc: "Identity confirmed",
                },
                {
                  icon: <Users size={16} className="text-blue-600" />,
                  label: "Secure platform",
                  desc: "GigMalawi guarantee",
                },
              ].map((t) => (
                <div
                  key={t.label}
                  className="bg-white border border-stone-200 rounded-[14px] p-4 text-center"
                >
                  <div className="flex justify-center mb-2">{t.icon}</div>
                  <p className="text-[13px] font-semibold text-[#111110]">
                    {t.label}
                  </p>
                  <p className="text-[11.5px] text-stone-400 mt-0.5">
                    {t.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Proposal form ──────────────────────────── */}
          <div className="lg:sticky lg:top-[80px] self-start">
            <div className="bg-[#111110] text-white rounded-[24px] p-7">
              <p className="text-[11px] uppercase tracking-[0.16em] text-red-400 font-semibold mb-3">
                Submit proposal
              </p>
              <h2
                className="text-[26px] font-black leading-[1.06] tracking-[-1px] mb-3"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Pitch your value
              </h2>
              <p className="text-[13.5px] leading-[1.75] text-white/45 font-light mb-7">
                Write a strong cover letter, set your bid, and tell the client
                how fast you can deliver.
              </p>

              {userRole === "CLIENT" ? (
                <div className="bg-white/5 border border-white/10 rounded-[14px] p-5 text-center">
                  <p className="text-[14px] text-white/50 font-light">
                    Clients cannot submit proposals. Switch to a freelancer
                    account to apply.
                  </p>
                </div>
              ) : proposalDone ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-5">
                    <CheckCircle2 size={26} className="text-emerald-400" />
                  </div>
                  <h3
                    className="text-[20px] font-black tracking-tight text-white mb-2"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    Proposal sent!
                  </h3>
                  <p className="text-[13.5px] text-white/45 font-light mb-6">
                    The client will review your proposal and get back to you.
                  </p>
                  <Link
                    href="/jobs"
                    className="text-[13.5px] text-red-400 font-semibold hover:text-red-300"
                  >
                    ← Browse more jobs
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmitProposal} className="space-y-4">
                  <div>
                    <label className="block text-[12.5px] text-white/50 font-medium mb-1.5">
                      Cover letter <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      required
                      rows={5}
                      placeholder="Explain why you're the right person for this job. Be specific about your experience and approach…"
                      className="w-full rounded-[10px] border border-white/10 bg-white/5 px-4 py-3 text-[14px] text-white placeholder-white/20 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-900/30 transition-all resize-none"
                    />
                    <p className="text-[11.5px] text-white/25 mt-1">
                      {coverLetter.length} chars
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12.5px] text-white/50 font-medium mb-1.5">
                        Bid (MWK) <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        required
                        placeholder={`≤ ${job.budget.toLocaleString()}`}
                        className="w-full rounded-[10px] border border-white/10 bg-white/5 px-3 py-3 text-[14px] text-white placeholder-white/20 outline-none focus:border-red-500 transition-all"
                      />
                      {bidAmount && (
                        <p className="text-[11px] text-white/30 mt-1">
                          MWK {Number(bidAmount).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[12.5px] text-white/50 font-medium mb-1.5">
                        Delivery (days) <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="number"
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                        required
                        placeholder="e.g. 14"
                        className="w-full rounded-[10px] border border-white/10 bg-white/5 px-3 py-3 text-[14px] text-white placeholder-white/20 outline-none focus:border-red-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Budget comparison */}
                  {bidAmount && Number(bidAmount) > job.budget && (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-amber-900/20 border border-amber-700/30 rounded-[10px]">
                      <AlertCircle
                        size={13}
                        className="text-amber-400 flex-shrink-0"
                      />
                      <p className="text-[12.5px] text-amber-300">
                        Your bid exceeds the client's budget of MWK{" "}
                        {job.budget.toLocaleString()}
                      </p>
                    </div>
                  )}

                  {message && (
                    <div
                      className={`flex items-start gap-2.5 px-4 py-3 rounded-[10px] text-[13.5px] ${
                        isSuccess
                          ? "bg-emerald-900/20 border border-emerald-700/30 text-emerald-300"
                          : "bg-red-900/20 border border-red-700/30 text-red-300"
                      }`}
                    >
                      {isSuccess ? (
                        <CheckCircle2
                          size={14}
                          className="flex-shrink-0 mt-0.5"
                        />
                      ) : (
                        <AlertCircle
                          size={14}
                          className="flex-shrink-0 mt-0.5"
                        />
                      )}
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-red-700 hover:bg-red-600 disabled:bg-red-900 text-white rounded-[10px] text-[15px] font-semibold transition-all"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Submit proposal
                      </>
                    )}
                  </button>

                  <p className="text-center text-[12px] text-white/25">
                    By submitting you agree to GigMalawi's{" "}
                    <Link
                      href="/terms"
                      className="text-white/40 hover:text-white/70 underline"
                    >
                      Terms of Service
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </DashboardShell>
  );
}
