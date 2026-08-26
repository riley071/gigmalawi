"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { acceptProposal, getJobProposals, rejectProposal } from "@/lib/api";
import DashboardShell from "../../../dashboard/DashboardShell";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Banknote,
  User,
  Star,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  Users,
  TrendingDown,
} from "lucide-react";

type Proposal = {
  id: string;
  coverLetter: string;
  bidAmount: number;
  deliveryTime: number;
  status: string;
  freelancer?: { fullName: string; email: string };
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  ACCEPTED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  REJECTED: "bg-red-50 text-red-600 border-red-200",
};

export default function JobProposalsPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;

  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState("");
  const [toastOk, setToastOk] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [filter, setFilter] = useState<
    "ALL" | "PENDING" | "ACCEPTED" | "REJECTED"
  >("ALL");
  const [sortBy, setSortBy] = useState<"bid_asc" | "bid_desc" | "delivery">(
    "bid_asc",
  );

  const loadProposals = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      const data = await getJobProposals(token, jobId);
      setProposals(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProposals();
  }, [jobId]);

  const showToast = (msg: string, ok: boolean) => {
    setToastMsg(msg);
    setToastOk(ok);
    setTimeout(() => setToastMsg(""), 3500);
  };

  const handleAccept = async (proposalId: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setActionLoading(proposalId);
    const data = await acceptProposal(token, proposalId);
    showToast(data.message || "Proposal accepted!", true);
    await loadProposals();
    setActionLoading(null);
  };

  const handleReject = async (proposalId: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setActionLoading(proposalId);
    const data = await rejectProposal(token, proposalId);
    showToast(data.message || "Proposal rejected.", false);
    await loadProposals();
    setActionLoading(null);
  };

  const filtered = proposals
    .filter((p) => filter === "ALL" || p.status === filter)
    .sort((a, b) => {
      if (sortBy === "bid_asc") return a.bidAmount - b.bidAmount;
      if (sortBy === "bid_desc") return b.bidAmount - a.bidAmount;
      return a.deliveryTime - b.deliveryTime;
    });

  const lowestBid = proposals.length
    ? Math.min(...proposals.map((p) => p.bidAmount))
    : 0;
  const pendingCount = proposals.filter((p) => p.status === "PENDING").length;
  const acceptedCount = proposals.filter((p) => p.status === "ACCEPTED").length;
  const avgBid = proposals.length
    ? Math.round(
        proposals.reduce((s, p) => s + p.bidAmount, 0) / proposals.length,
      )
    : 0;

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
                href="/my-jobs"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-stone-200 bg-white text-[13.5px] font-medium text-stone-600 hover:bg-stone-50 transition-all"
              >
                <ArrowLeft size={14} /> My jobs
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

        {/* ── Toast ────────────────────────────────────────────── */}
        {toastMsg && (
          <div
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-[14px] border shadow-lg text-[14px] font-medium transition-all ${
              toastOk
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {toastOk ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            {toastMsg}
          </div>
        )}

        <div className="max-w-5xl mx-auto px-6 py-10">
          {/* Page title */}
          <div className="mb-8">
            <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.13em] uppercase text-red-700 mb-3">
              <span className="w-5 h-px bg-red-700 flex-shrink-0" />
              Proposal review
            </p>
            <h1
              className="text-[clamp(28px,4vw,44px)] font-black leading-[1.05] tracking-[-2px] text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Review proposals
            </h1>
          </div>

          {/* ── Stats strip ──────────────────────────────────── */}
          {proposals.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {[
                {
                  icon: <Users size={16} className="text-red-700" />,
                  label: "Total proposals",
                  value: proposals.length.toString(),
                  bg: "bg-red-50 border-red-100",
                  val: "text-red-700",
                },
                {
                  icon: <Clock size={16} className="text-amber-600" />,
                  label: "Awaiting review",
                  value: pendingCount.toString(),
                  bg: "bg-amber-50 border-amber-100",
                  val: "text-amber-700",
                },
                {
                  icon: <CheckCircle2 size={16} className="text-emerald-600" />,
                  label: "Accepted",
                  value: acceptedCount.toString(),
                  bg: "bg-emerald-50 border-emerald-100",
                  val: "text-emerald-700",
                },
                {
                  icon: <TrendingDown size={16} className="text-blue-600" />,
                  label: "Lowest bid",
                  value: `MWK ${lowestBid.toLocaleString()}`,
                  bg: "bg-blue-50 border-blue-100",
                  val: "text-blue-700",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`bg-white border border-stone-200 rounded-[16px] p-4`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl ${s.bg} border flex items-center justify-center mb-3`}
                  >
                    {s.icon}
                  </div>
                  <p
                    className={`text-[22px] font-black tracking-[-1px] leading-none ${s.val} mb-1`}
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {s.value}
                  </p>
                  <p className="text-[12px] text-stone-400">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* ── Filters & sort ───────────────────────────────── */}
          {proposals.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2">
                {(["ALL", "PENDING", "ACCEPTED", "REJECTED"] as const).map(
                  (f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3.5 py-2 rounded-full text-[12.5px] font-medium border transition-all ${
                        filter === f
                          ? "bg-red-700 text-white border-red-700"
                          : "bg-white text-stone-600 border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      {f === "ALL"
                        ? `All (${proposals.length})`
                        : f.charAt(0) +
                          f.slice(1).toLowerCase() +
                          ` (${proposals.filter((p) => p.status === f).length})`}
                    </button>
                  ),
                )}
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2 rounded-[10px] border border-stone-200 bg-white text-[13px] text-stone-600 outline-none"
              >
                <option value="bid_asc">Sort: Lowest bid</option>
                <option value="bid_desc">Sort: Highest bid</option>
                <option value="delivery">Sort: Fastest delivery</option>
              </select>
            </div>
          )}

          {/* ── Content ──────────────────────────────────────── */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full border-4 border-red-100 border-t-red-700 animate-spin mx-auto mb-4" />
                <p className="text-stone-500 text-[14px]">Loading proposals…</p>
              </div>
            </div>
          ) : proposals.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-[24px] flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-14 h-14 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400 mb-5">
                <Users size={24} />
              </div>
              <h3
                className="text-[20px] font-black tracking-tight text-[#111110] mb-2"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                No proposals yet
              </h3>
              <p className="text-[14px] text-stone-500 font-light max-w-sm mb-6">
                Freelancers haven't applied yet. Make sure your job post is
                clear and your budget is competitive.
              </p>
              <Link
                href="/my-jobs"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-[10px] text-[14px] font-semibold transition-all"
              >
                View my jobs
              </Link>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-[16px] py-12 text-center">
              <p className="text-[15px] text-stone-500 font-light">
                No proposals match this filter.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((proposal, idx) => {
                const isOpen = expanded === proposal.id;
                const isLoading = actionLoading === proposal.id;
                const isLowest =
                  proposal.bidAmount === lowestBid && proposals.length > 1;

                return (
                  <div
                    key={proposal.id}
                    className={`bg-white border rounded-[20px] overflow-hidden transition-all ${
                      proposal.status === "ACCEPTED"
                        ? "border-emerald-200 ring-1 ring-emerald-200"
                        : "border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    {/* Card header — always visible */}
                    <div
                      className="px-6 py-5 flex items-start gap-4 cursor-pointer"
                      onClick={() => setExpanded(isOpen ? null : proposal.id)}
                    >
                      {/* Avatar */}
                      <div className="w-11 h-11 rounded-full bg-[#111110] text-white flex items-center justify-center font-bold text-[15px] flex-shrink-0">
                        {proposal.freelancer?.fullName?.charAt(0) ?? "F"}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <p
                            className="text-[16px] font-bold text-[#111110] tracking-tight"
                            style={{ fontFamily: "'Fraunces', serif" }}
                          >
                            {proposal.freelancer?.fullName || "Freelancer"}
                          </p>
                          {isLowest && (
                            <span className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 rounded-full text-[11px] text-emerald-700 font-semibold">
                              <Star size={10} fill="currentColor" /> Lowest bid
                            </span>
                          )}
                        </div>
                        <p className="text-[13px] text-stone-400">
                          {proposal.freelancer?.email}
                        </p>

                        {/* Key numbers */}
                        <div className="flex flex-wrap gap-4 mt-3 text-[13px]">
                          <span className="flex items-center gap-1.5 font-bold text-red-700">
                            <Banknote size={13} /> MWK{" "}
                            {proposal.bidAmount.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1.5 text-stone-500">
                            <Clock size={13} /> {proposal.deliveryTime} days
                          </span>
                          {avgBid > 0 && proposal.bidAmount < avgBid && (
                            <span className="text-emerald-600 font-medium text-[12px]">
                              MWK{" "}
                              {(avgBid - proposal.bidAmount).toLocaleString()}{" "}
                              below avg
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={`text-[11.5px] font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[proposal.status] || "bg-stone-100 text-stone-600 border-stone-200"}`}
                        >
                          {proposal.status.charAt(0) +
                            proposal.status.slice(1).toLowerCase()}
                        </span>
                        {isOpen ? (
                          <ChevronUp size={16} className="text-stone-400" />
                        ) : (
                          <ChevronDown size={16} className="text-stone-400" />
                        )}
                      </div>
                    </div>

                    {/* Expanded content */}
                    {isOpen && (
                      <div className="px-6 pb-6 border-t border-stone-100 pt-5">
                        <h4 className="text-[12.5px] font-semibold text-stone-400 uppercase tracking-wide mb-3">
                          Cover letter
                        </h4>
                        <p className="text-[14.5px] leading-[1.85] text-stone-600 font-light mb-6 whitespace-pre-line">
                          {proposal.coverLetter}
                        </p>

                        {/* Proposal details */}
                        <div className="grid grid-cols-3 gap-3 mb-6">
                          {[
                            {
                              label: "Bid amount",
                              value: `MWK ${proposal.bidAmount.toLocaleString()}`,
                            },
                            {
                              label: "Delivery time",
                              value: `${proposal.deliveryTime} days`,
                            },
                            {
                              label: "vs. budget",
                              value:
                                proposal.bidAmount <= 0
                                  ? "Within budget"
                                  : `${(proposal.bidAmount / 1000).toFixed(0)}K bid`,
                            },
                          ].map((d) => (
                            <div
                              key={d.label}
                              className="bg-stone-50 border border-stone-100 rounded-[12px] p-3.5"
                            >
                              <p className="text-[11px] text-stone-400 uppercase tracking-wide mb-1">
                                {d.label}
                              </p>
                              <p className="text-[15px] font-bold text-[#111110]">
                                {d.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Actions */}
                        {proposal.status === "PENDING" && (
                          <div className="flex gap-3">
                            <button
                              onClick={() => handleAccept(proposal.id)}
                              disabled={isLoading}
                              className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-700 hover:bg-red-800 disabled:bg-red-400 text-white rounded-[10px] text-[14px] font-semibold transition-all"
                            >
                              {isLoading ? (
                                <Loader2 size={15} className="animate-spin" />
                              ) : (
                                <CheckCircle2 size={15} />
                              )}
                              Accept proposal
                            </button>
                            <button
                              onClick={() => handleReject(proposal.id)}
                              disabled={isLoading}
                              className="flex items-center justify-center gap-2 px-6 py-3 border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 rounded-[10px] text-[14px] font-medium transition-all disabled:opacity-50"
                            >
                              {isLoading ? (
                                <Loader2 size={14} className="animate-spin" />
                              ) : (
                                <XCircle size={14} />
                              )}
                              Decline
                            </button>
                          </div>
                        )}

                        {proposal.status === "ACCEPTED" && (
                          <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-[12px]">
                            <CheckCircle2
                              size={16}
                              className="text-emerald-600 flex-shrink-0"
                            />
                            <p className="text-[13.5px] text-emerald-700 font-medium">
                              Proposal accepted · A contract has been created
                              for this project.
                            </p>
                          </div>
                        )}

                        {proposal.status === "REJECTED" && (
                          <div className="flex items-center gap-3 px-4 py-3 bg-stone-50 border border-stone-200 rounded-[12px]">
                            <XCircle
                              size={16}
                              className="text-stone-400 flex-shrink-0"
                            />
                            <p className="text-[13.5px] text-stone-500 font-light">
                              This proposal was declined.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </DashboardShell>
  );
}
