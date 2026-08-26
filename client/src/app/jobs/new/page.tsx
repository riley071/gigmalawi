"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createJob } from "@/lib/api";
import DashboardShell from "../../dashboard/DashboardShell";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Clock,
  DollarSign,
  Tag,
  Layers,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const CATEGORIES = [
  "Web Design",
  "Mobile Development",
  "UI/UX Design",
  "Graphic Design",
  "Copywriting",
  "Social Media",
  "Data & Analytics",
  "Video & Photography",
  "Finance & Accounting",
  "Admin & Support",
  "Marketing",
  "Other",
];

const EXPERIENCE_LEVELS = [
  {
    val: "Beginner",
    label: "Beginner",
    desc: "New or junior talent, lower cost",
  },
  {
    val: "Intermediate",
    label: "Intermediate",
    desc: "Some experience, balanced cost",
  },
  { val: "Expert", label: "Expert", desc: "Senior talent, premium results" },
];

const TIPS = [
  "Use a specific title — e.g. 'React developer for fintech dashboard' not just 'Developer needed'",
  "Describe the outcome you want, not just the tasks involved",
  "Set a realistic budget — top freelancers filter by this",
  "List exact skills so the right people self-select",
];

const STEPS = ["Job details", "Budget & timeline", "Requirements", "Review"];

export default function NewJobPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    category: "",
    deadline: "",
    skillsRequired: "",
    experienceLevel: "",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCategorySelect = (cat: string) =>
    setFormData({ ...formData, category: cat });

  const handleLevelSelect = (val: string) =>
    setFormData({ ...formData, experienceLevel: val });

  const canProceed = () => {
    if (step === 0)
      return (
        formData.title.trim() &&
        formData.description.trim() &&
        formData.category
      );
    if (step === 1) return formData.budget && formData.deadline;
    if (step === 2) return true;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage("");
    const token = localStorage.getItem("token");
    if (!token) {
      setIsError(true);
      setMessage("You must be logged in.");
      setLoading(false);
      return;
    }
    try {
      const data = await createJob(token, {
        title: formData.title,
        description: formData.description,
        budget: Number(formData.budget),
        category: formData.category,
        deadline: formData.deadline,
        skillsRequired: formData.skillsRequired,
        experienceLevel: formData.experienceLevel,
      });
      if (data.job) {
        router.push("/my-jobs");
      } else {
        setIsError(true);
        setMessage(data.message || "Failed to create job.");
      }
    } catch {
      setIsError(true);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell title="" subtitle="">
      <main
        className="min-h-screen bg-[#f6f3ef] flex"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* ── Left panel ───────────────────────────────────────── */}
        <div className="hidden lg:flex lg:w-[380px] xl:w-[420px] bg-[#111110] flex-col justify-between p-12 flex-shrink-0 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full bg-red-700/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-10 w-[320px] h-[320px] rounded-full bg-white/[0.03]" />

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
            <p className="text-[11px] uppercase tracking-[0.16em] text-red-400 font-semibold mb-4">
              Client workspace
            </p>
            <h1
              className="text-[clamp(32px,3vw,44px)] font-black leading-[1.05] tracking-[-2px] text-white mb-5"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Post a job and
              <br />
              attract premium
              <br />
              <em className="text-red-500 italic">Malawian talent.</em>
            </h1>
            <p className="text-[14.5px] leading-[1.8] text-white/40 font-light mb-10 max-w-[300px]">
              Clear job posts attract better proposals. Take 3 minutes to get it
              right.
            </p>

            {/* Progress steps */}
            <div className="space-y-3">
              {STEPS.map((s, i) => (
                <div
                  key={s}
                  className={`flex items-center gap-3 transition-all ${i === step ? "opacity-100" : i < step ? "opacity-60" : "opacity-25"}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 transition-all ${
                      i < step
                        ? "bg-emerald-500 text-white"
                        : i === step
                          ? "bg-red-700 text-white"
                          : "border border-white/20 text-white/40"
                    }`}
                  >
                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                  </div>
                  <span
                    className={`text-[13.5px] font-medium ${i === step ? "text-white" : "text-white/40"}`}
                  >
                    {s}
                  </span>
                  {i === step && (
                    <ChevronRight size={14} className="text-red-400 ml-auto" />
                  )}
                </div>
              ))}
            </div>

            {/* Tips */}
            <div className="mt-10 pt-10 border-t border-white/8">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={13} className="text-red-400" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35">
                  Tips for better proposals
                </p>
              </div>
              <ul className="space-y-3">
                {TIPS.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 text-[12.5px] text-white/30 font-light leading-snug"
                  >
                    <span className="w-1 h-1 rounded-full bg-red-700 flex-shrink-0 mt-1.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-[12px] text-white/20 relative z-10">
            Quality job posts attract better proposals.
          </p>
        </div>

        {/* ── Right: Form ───────────────────────────────────────── */}
        <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
          {/* Mobile header */}
          <div className="lg:hidden px-6 py-4 border-b border-stone-200 bg-white flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-700" />
              <span
                className="text-[18px] font-bold tracking-tight"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Gig<span className="text-red-700">Malawi</span>
              </span>
            </Link>
            <Link
              href="/dashboard"
              className="text-[13px] text-stone-500 hover:text-stone-700"
            >
              Cancel
            </Link>
          </div>

          {/* Mobile step bar */}
          <div className="lg:hidden px-6 pt-5 pb-3">
            <div className="flex items-center gap-1">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1 rounded-full transition-all ${i <= step ? "bg-red-700" : "bg-stone-200"}`}
                />
              ))}
            </div>
            <p className="text-[12px] text-stone-400 mt-2">
              Step {step + 1} of {STEPS.length} — {STEPS[step]}
            </p>
          </div>

          <div className="flex-1 flex items-start justify-center p-6 lg:p-12">
            <div className="w-full max-w-[640px]">
              {/* Step header */}
              <div className="mb-8">
                <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.13em] uppercase text-red-700 mb-3">
                  <span className="w-5 h-px bg-red-700 flex-shrink-0" />
                  Step {step + 1} of {STEPS.length}
                </p>
                <h2
                  className="text-[clamp(26px,3vw,36px)] font-black tracking-[-1.2px] leading-[1.1] text-[#111110]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {step === 0 && "Tell us about the job"}
                  {step === 1 && "Budget & timeline"}
                  {step === 2 && "Skills & requirements"}
                  {step === 3 && "Review and publish"}
                </h2>
              </div>

              {/* ── STEP 0: Job details ─────────────────────────── */}
              {step === 0 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                      Job title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. React developer for fintech dashboard"
                      className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                    />
                    <p className="text-[12px] text-stone-400 mt-1.5">
                      Be specific — good titles attract the right freelancers.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Describe the project, the outcome you want, and any important context…"
                      className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all resize-none"
                    />
                    <p className="text-[12px] text-stone-400 mt-1.5">
                      {formData.description.length} characters · aim for at
                      least 150
                    </p>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-2.5 tracking-wide">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleCategorySelect(cat)}
                          className={`py-2.5 px-3 rounded-[10px] text-[13px] font-medium text-left border transition-all ${
                            formData.category === cat
                              ? "border-red-700 bg-red-50 text-red-700 shadow-[0_0_0_3px_rgba(185,28,28,0.08)]"
                              : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── STEP 1: Budget & timeline ────────────────────── */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                      Budget (MWK) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <DollarSign
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />
                      <input
                        type="number"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="e.g. 450000"
                        className="w-full bg-white border border-stone-200 rounded-[10px] pl-10 pr-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                      />
                    </div>
                    {formData.budget && (
                      <p className="text-[12px] text-stone-500 mt-1.5">
                        = MWK {Number(formData.budget).toLocaleString()}
                      </p>
                    )}

                    {/* Budget presets */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {["50000", "100000", "250000", "500000", "1000000"].map(
                        (preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, budget: preset })
                            }
                            className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                              formData.budget === preset
                                ? "bg-red-50 border-red-300 text-red-700"
                                : "bg-white border-stone-200 text-stone-500 hover:border-stone-300"
                            }`}
                          >
                            MWK {Number(preset).toLocaleString()}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                      Deadline <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Clock
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />
                      <input
                        type="date"
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full bg-white border border-stone-200 rounded-[10px] pl-10 pr-4 py-3 text-[14.5px] text-[#111110] outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                      />
                    </div>
                  </div>

                  {/* Budget guidance card */}
                  <div className="bg-stone-50 border border-stone-200 rounded-[14px] p-5">
                    <p className="text-[12px] font-semibold text-stone-500 uppercase tracking-wide mb-3">
                      Budget guidance
                    </p>
                    <div className="space-y-2 text-[13px] text-stone-500">
                      <div className="flex justify-between">
                        <span>Basic design / writing task</span>
                        <span className="font-semibold text-stone-700">
                          MWK 50K–150K
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mid-size web / app project</span>
                        <span className="font-semibold text-stone-700">
                          MWK 200K–600K
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Complex or long-term work</span>
                        <span className="font-semibold text-stone-700">
                          MWK 700K+
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── STEP 2: Skills & requirements ───────────────── */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-2.5 tracking-wide">
                      Experience level
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {EXPERIENCE_LEVELS.map((lvl) => (
                        <button
                          key={lvl.val}
                          type="button"
                          onClick={() => handleLevelSelect(lvl.val)}
                          className={`flex flex-col gap-1 p-4 rounded-[12px] border-2 text-left transition-all ${
                            formData.experienceLevel === lvl.val
                              ? "border-red-700 bg-red-50 shadow-[0_0_0_3px_rgba(185,28,28,0.08)]"
                              : "border-stone-200 bg-white hover:border-stone-300"
                          }`}
                        >
                          <p
                            className={`text-[14px] font-bold tracking-tight ${formData.experienceLevel === lvl.val ? "text-red-700" : "text-[#111110]"}`}
                          >
                            {lvl.label}
                          </p>
                          <p className="text-[12px] text-stone-400 leading-snug">
                            {lvl.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                      Skills required
                    </label>
                    <div className="relative">
                      <Tag
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />
                      <input
                        type="text"
                        name="skillsRequired"
                        value={formData.skillsRequired}
                        onChange={handleChange}
                        placeholder="e.g. Next.js, Figma, Node.js, Tailwind CSS"
                        className="w-full bg-white border border-stone-200 rounded-[10px] pl-10 pr-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                      />
                    </div>
                    <p className="text-[12px] text-stone-400 mt-1.5">
                      Separate skills with commas.
                    </p>

                    {/* Skill tags preview */}
                    {formData.skillsRequired && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {formData.skillsRequired
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean)
                          .map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1 bg-white border border-stone-200 rounded-full text-[12.5px] text-stone-600 font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── STEP 3: Review ───────────────────────────────── */}
              {step === 3 && (
                <div className="space-y-4">
                  {[
                    {
                      icon: <FileText size={16} />,
                      label: "Job title",
                      value: formData.title,
                    },
                    {
                      icon: <Layers size={16} />,
                      label: "Category",
                      value: formData.category,
                    },
                    {
                      icon: <DollarSign size={16} />,
                      label: "Budget",
                      value: formData.budget
                        ? `MWK ${Number(formData.budget).toLocaleString()}`
                        : "—",
                    },
                    {
                      icon: <Clock size={16} />,
                      label: "Deadline",
                      value: formData.deadline
                        ? new Date(formData.deadline).toLocaleDateString(
                            "en-GB",
                            { day: "numeric", month: "long", year: "numeric" },
                          )
                        : "—",
                    },
                    {
                      icon: <Briefcase size={16} />,
                      label: "Experience level",
                      value: formData.experienceLevel || "Not specified",
                    },
                    {
                      icon: <Tag size={16} />,
                      label: "Skills",
                      value: formData.skillsRequired || "Not specified",
                    },
                  ].map((field) => (
                    <div
                      key={field.label}
                      className="bg-white border border-stone-200 rounded-[12px] px-5 py-4 flex items-start gap-4"
                    >
                      <div className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center flex-shrink-0">
                        {field.icon}
                      </div>
                      <div>
                        <p className="text-[11.5px] text-stone-400 uppercase tracking-wide mb-0.5">
                          {field.label}
                        </p>
                        <p className="text-[14.5px] font-semibold text-[#111110]">
                          {field.value}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="bg-white border border-stone-200 rounded-[12px] px-5 py-4">
                    <p className="text-[11.5px] text-stone-400 uppercase tracking-wide mb-2">
                      Description
                    </p>
                    <p className="text-[14px] text-stone-600 leading-[1.75] font-light">
                      {formData.description}
                    </p>
                  </div>

                  {message && (
                    <div
                      className={`flex items-start gap-2.5 px-4 py-3 rounded-[10px] text-[13.5px] ${
                        isError
                          ? "bg-red-50 border border-red-200 text-red-700"
                          : "bg-green-50 border border-green-200 text-green-700"
                      }`}
                    >
                      {isError ? (
                        <AlertCircle
                          size={15}
                          className="flex-shrink-0 mt-0.5"
                        />
                      ) : (
                        <CheckCircle2
                          size={15}
                          className="flex-shrink-0 mt-0.5"
                        />
                      )}
                      {message}
                    </div>
                  )}
                </div>
              )}

              {/* ── Navigation ───────────────────────────────────── */}
              <div className="flex items-center gap-3 mt-8">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-3.5 border border-stone-200 bg-white text-stone-700 rounded-[10px] text-[14px] font-medium hover:bg-stone-50 transition-all"
                  >
                    Back
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => canProceed() && setStep(step + 1)}
                    disabled={!canProceed()}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-red-700 hover:bg-red-800 disabled:bg-stone-200 disabled:text-stone-400 text-white rounded-[10px] text-[14.5px] font-semibold transition-all"
                  >
                    Continue <ArrowRight size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-red-700 hover:bg-red-800 disabled:bg-red-400 text-white rounded-[10px] text-[14.5px] font-semibold transition-all"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      <>
                        Publish job <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                )}

                {step === 0 && (
                  <Link
                    href="/dashboard"
                    className="px-5 py-3.5 text-stone-500 text-[14px] hover:text-stone-700 transition-colors"
                  >
                    Cancel
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </DashboardShell>
  );
}
