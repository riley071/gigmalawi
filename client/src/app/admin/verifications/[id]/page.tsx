"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import {
  approveFreelancerVerification,
  getFreelancerVerificationById,
  getProfile,
  rejectFreelancerVerification,
} from "@/lib/api";

type VerificationProfile = {
  id: string;
  professionalTitle?: string | null;
  bio?: string | null;
  skills?: string | null;
  hourlyRate?: number | null;
  yearsOfExperience?: number | null;
  location?: string | null;
  phoneNumber?: string | null;
  preferredCategory?: string | null;
  cvUrl?: string | null;
  nationalIdUrl?: string | null;
  verificationStatus: string;
  verificationNotes?: string | null;
  user?: {
    id: string;
    fullName: string;
    email: string;
    status: string;
    role: string;
  };
  education?: Array<{
    id: string;
    institution: string;
    qualification: string;
    fieldOfStudy?: string | null;
    startYear?: number | null;
    endYear?: number | null;
  }>;
  certifications?: Array<{
    id: string;
    name: string;
    issuer?: string | null;
    issueYear?: number | null;
    credentialUrl?: string | null;
  }>;
  portfolios?: Array<{
    id: string;
    title: string;
    description?: string | null;
    projectUrl?: string | null;
    imageUrl?: string | null;
  }>;
};

export default function AdminVerificationDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [profile, setProfile] = useState<VerificationProfile | null>(null);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const data = await getFreelancerVerificationById(token, id);
    setProfile(data);
  };

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const me = await getProfile(token);

        if (me.role !== "ADMIN") {
          router.push("/dashboard");
          return;
        }

        await loadProfile();
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [id, router]);

  const handleApprove = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await approveFreelancerVerification(token, id);
    setMessage(res.message || "Approved");
    await loadProfile();
  };

  const handleReject = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await rejectFreelancerVerification(token, id, notes);
    setMessage(res.message || "Rejected");
    await loadProfile();
  };

  if (loading) {
    return <main className="min-h-screen bg-[#f6f3ef] p-10">Loading...</main>;
  }

  if (!profile) {
    return <main className="min-h-screen bg-[#f6f3ef] p-10">Not found</main>;
  }

  return (
    <AdminShell
      title="Verification Review"
      subtitle="Assess freelancer credibility and approve or reject submission."
    >
      {message && (
        <div className="mb-6 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
          {message}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-stone-200 bg-white p-8">
          <h2 className="text-[26px] font-bold tracking-tight text-[#111110]">
            {profile.user?.fullName}
          </h2>
          <p className="mt-1 text-[14px] text-stone-500">
            {profile.user?.email}
          </p>

          <div className="mt-6 space-y-4 text-[14px] text-stone-600">
            <p>
              <span className="font-semibold text-[#111110]">Title:</span>{" "}
              {profile.professionalTitle || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">Bio:</span>{" "}
              {profile.bio || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">Skills:</span>{" "}
              {profile.skills || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">Rate:</span>{" "}
              {profile.hourlyRate ?? "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">Experience:</span>{" "}
              {profile.yearsOfExperience ?? "Not set"} years
            </p>
            <p>
              <span className="font-semibold text-[#111110]">Location:</span>{" "}
              {profile.location || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">Phone:</span>{" "}
              {profile.phoneNumber || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">
                Preferred category:
              </span>{" "}
              {profile.preferredCategory || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">CV URL:</span>{" "}
              {profile.cvUrl || "Not set"}
            </p>
            <p>
              <span className="font-semibold text-[#111110]">
                National ID URL:
              </span>{" "}
              {profile.nationalIdUrl || "Not set"}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-[18px] font-bold text-[#111110]">Education</h3>
            <div className="mt-3 space-y-3">
              {profile.education?.length ? (
                profile.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-[16px] bg-stone-50 p-4 text-[14px] text-stone-600"
                  >
                    <p className="font-semibold text-[#111110]">
                      {edu.qualification}
                    </p>
                    <p>{edu.institution}</p>
                    <p>{edu.fieldOfStudy || "No field specified"}</p>
                  </div>
                ))
              ) : (
                <p className="text-[14px] text-stone-500">
                  No education records.
                </p>
              )}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-[18px] font-bold text-[#111110]">
              Certifications
            </h3>
            <div className="mt-3 space-y-3">
              {profile.certifications?.length ? (
                profile.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-[16px] bg-stone-50 p-4 text-[14px] text-stone-600"
                  >
                    <p className="font-semibold text-[#111110]">{cert.name}</p>
                    <p>{cert.issuer || "No issuer"}</p>
                  </div>
                ))
              ) : (
                <p className="text-[14px] text-stone-500">No certifications.</p>
              )}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-[18px] font-bold text-[#111110]">Portfolio</h3>
            <div className="mt-3 space-y-3">
              {profile.portfolios?.length ? (
                profile.portfolios.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[16px] bg-stone-50 p-4 text-[14px] text-stone-600"
                  >
                    <p className="font-semibold text-[#111110]">{item.title}</p>
                    <p>{item.description || "No description"}</p>
                    <p>{item.projectUrl || "No project URL"}</p>
                  </div>
                ))
              ) : (
                <p className="text-[14px] text-stone-500">
                  No portfolio items.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-stone-200 bg-white p-8 h-fit">
          <p className="text-[12px] uppercase tracking-[0.14em] text-stone-400 font-semibold">
            Verification status
          </p>
          <p className="mt-3 text-[26px] font-bold text-[#111110]">
            {profile.verificationStatus}
          </p>

          <div className="mt-6 space-y-4">
            <button
              onClick={handleApprove}
              className="w-full rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
            >
              Approve verification
            </button>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Reason for rejection..."
              className="w-full min-h-[120px] rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />

            <button
              onClick={handleReject}
              className="w-full rounded-[10px] border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-[#111110] hover:bg-stone-50"
            >
              Reject verification
            </button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
