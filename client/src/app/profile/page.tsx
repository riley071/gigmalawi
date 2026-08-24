"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardShell from "../../app/dashboard/DashboardShell";
import {
  addCertification,
  addEducation,
  addPortfolioItem,
  getMyFreelancerProfile,
  getProfile,
  submitFreelancerVerification,
  updateMyFreelancerProfile,
} from "@/lib/api";

type FreelancerProfileData = {
  id: string;
  professionalTitle?: string | null;
  bio?: string | null;
  skills?: string | null;
  hourlyRate?: number | null;
  yearsOfExperience?: number | null;
  location?: string | null;
  phoneNumber?: string | null;
  profileImage?: string | null;
  availability?: boolean | null;
  preferredCategory?: string | null;
  cvUrl?: string | null;
  nationalIdUrl?: string | null;
  verificationStatus?: string | null;
  verificationNotes?: string | null;
  verificationSubmittedAt?: string | null;
  verifiedAt?: string | null;
  user?: {
    fullName: string;
    email: string;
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

type BasicProfile = {
  fullName: string;
  email: string;
  role: string;
  freelancerProfile?: any;
  clientProfile?: any;
};

export default function ProfilePage() {
  const router = useRouter();

  const [role, setRole] = useState<string>("");
  const [basicProfile, setBasicProfile] = useState<BasicProfile | null>(null);
  const [freelancerProfile, setFreelancerProfile] =
    useState<FreelancerProfileData | null>(null);

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [submittingVerification, setSubmittingVerification] = useState(false);

  const [formData, setFormData] = useState({
    professionalTitle: "",
    bio: "",
    skills: "",
    hourlyRate: "",
    yearsOfExperience: "",
    location: "",
    phoneNumber: "",
    profileImage: "",
    availability: true,
    preferredCategory: "",
    cvUrl: "",
    nationalIdUrl: "",
  });

  const [portfolioData, setPortfolioData] = useState({
    title: "",
    description: "",
    projectUrl: "",
    imageUrl: "",
  });

  const [educationData, setEducationData] = useState({
    institution: "",
    qualification: "",
    fieldOfStudy: "",
    startYear: "",
    endYear: "",
  });

  const [certificationData, setCertificationData] = useState({
    name: "",
    issuer: "",
    issueYear: "",
    credentialUrl: "",
  });

  const loadData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const profile = await getProfile(token);
      setBasicProfile(profile);
      setRole(profile.role);

      if (profile.role === "FREELANCER") {
        const freelancerData = await getMyFreelancerProfile(token);
        setFreelancerProfile(freelancerData);

        setFormData({
          professionalTitle: freelancerData.professionalTitle || "",
          bio: freelancerData.bio || "",
          skills: freelancerData.skills || "",
          hourlyRate:
            freelancerData.hourlyRate !== null &&
            freelancerData.hourlyRate !== undefined
              ? String(freelancerData.hourlyRate)
              : "",
          yearsOfExperience:
            freelancerData.yearsOfExperience !== null &&
            freelancerData.yearsOfExperience !== undefined
              ? String(freelancerData.yearsOfExperience)
              : "",
          location: freelancerData.location || "",
          phoneNumber: freelancerData.phoneNumber || "",
          profileImage: freelancerData.profileImage || "",
          availability:
            freelancerData.availability !== null &&
            freelancerData.availability !== undefined
              ? freelancerData.availability
              : true,
          preferredCategory: freelancerData.preferredCategory || "",
          cvUrl: freelancerData.cvUrl || "",
          nationalIdUrl: freelancerData.nationalIdUrl || "",
        });
      }
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [router]);

  const completion = useMemo(() => {
    if (role !== "FREELANCER") return 100;

    const checks = [
      !!formData.professionalTitle,
      !!formData.bio,
      !!formData.skills,
      !!formData.hourlyRate,
      !!formData.yearsOfExperience,
      !!formData.location,
      !!formData.phoneNumber,
      !!formData.preferredCategory,
      !!formData.cvUrl,
      !!formData.nationalIdUrl,
    ];

    const done = checks.filter(Boolean).length;
    return Math.round((done / checks.length) * 100);
  }, [formData, role]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await updateMyFreelancerProfile(token, formData);
      setMessage(res.message || "Profile updated successfully");
      await loadData();
    } catch {
      setMessage("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitVerification = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    setSubmittingVerification(true);
    setMessage("");

    try {
      const res = await submitFreelancerVerification(token);
      setMessage(res.message || "Verification submitted");
      await loadData();
    } catch {
      setMessage("Failed to submit verification");
    } finally {
      setSubmittingVerification(false);
    }
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await addPortfolioItem(token, portfolioData);
      setMessage(res.message || "Portfolio item added");
      setPortfolioData({
        title: "",
        description: "",
        projectUrl: "",
        imageUrl: "",
      });
      await loadData();
    } catch {
      setMessage("Failed to add portfolio item");
    }
  };

  const handleAddEducation = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await addEducation(token, educationData);
      setMessage(res.message || "Education added");
      setEducationData({
        institution: "",
        qualification: "",
        fieldOfStudy: "",
        startYear: "",
        endYear: "",
      });
      await loadData();
    } catch {
      setMessage("Failed to add education");
    }
  };

  const handleAddCertification = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await addCertification(token, certificationData);
      setMessage(res.message || "Certification added");
      setCertificationData({
        name: "",
        issuer: "",
        issueYear: "",
        credentialUrl: "",
      });
      await loadData();
    } catch {
      setMessage("Failed to add certification");
    }
  };

  if (loading) {
    return <main className="min-h-screen bg-[#f6f3ef] p-10">Loading...</main>;
  }

  if (!basicProfile) return null;

  if (role !== "FREELANCER") {
    return (
      <DashboardShell
        role={role}
        title="Profile"
        subtitle="View your account information."
      >
        <div className="rounded-[28px] border border-stone-200 bg-white p-8">
          <div className="space-y-5">
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-stone-400">
                Full name
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#111110]">
                {basicProfile.fullName}
              </p>
            </div>

            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-stone-400">
                Email
              </p>
              <p className="mt-1 text-[15px] text-stone-600">
                {basicProfile.email}
              </p>
            </div>

            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-stone-400">
                Role
              </p>
              <p className="mt-1 text-[15px] text-stone-600">
                {basicProfile.role}
              </p>
            </div>
          </div>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      role={role}
      title="Freelancer Profile"
      subtitle="Build a credible professional profile and submit it for verification."
    >
      {message && (
        <div className="mb-6 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
          {message}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-stone-200 bg-white p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[12px] uppercase tracking-[0.14em] text-stone-400 font-semibold">
                  Verification status
                </p>
                <p className="mt-2 text-[28px] font-black text-[#111110]">
                  {freelancerProfile?.verificationStatus || "UNVERIFIED"}
                </p>
                {freelancerProfile?.verificationNotes && (
                  <p className="mt-2 text-[14px] text-stone-500">
                    Notes: {freelancerProfile.verificationNotes}
                  </p>
                )}
              </div>

              <div className="min-w-[180px]">
                <p className="text-[12px] uppercase tracking-[0.08em] text-stone-400">
                  Profile completion
                </p>
                <p className="mt-2 text-[24px] font-bold text-[#111110]">
                  {completion}%
                </p>
                <div className="mt-3 h-2 rounded-full bg-stone-200">
                  <div
                    className="h-2 rounded-full bg-red-700"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmitVerification}
              disabled={
                submittingVerification ||
                freelancerProfile?.verificationStatus === "PENDING" ||
                freelancerProfile?.verificationStatus === "VERIFIED"
              }
              className="mt-6 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800 disabled:bg-red-300"
            >
              {submittingVerification
                ? "Submitting..."
                : freelancerProfile?.verificationStatus === "VERIFIED"
                  ? "Already verified"
                  : freelancerProfile?.verificationStatus === "PENDING"
                    ? "Verification pending"
                    : "Submit for verification"}
            </button>
          </div>

          <form
            onSubmit={handleSaveProfile}
            className="rounded-[28px] border border-stone-200 bg-white p-8"
          >
            <h2 className="text-[24px] font-bold tracking-tight text-[#111110]">
              Professional Information
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Professional title
                </label>
                <input
                  type="text"
                  name="professionalTitle"
                  value={formData.professionalTitle}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={5}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Skills
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, Node.js, UI/UX, PHP"
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Hourly rate
                </label>
                <input
                  type="number"
                  name="hourlyRate"
                  value={formData.hourlyRate}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Years of experience
                </label>
                <input
                  type="number"
                  name="yearsOfExperience"
                  value={formData.yearsOfExperience}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Phone number
                </label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Preferred category
                </label>
                <input
                  type="text"
                  name="preferredCategory"
                  value={formData.preferredCategory}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  Profile image URL
                </label>
                <input
                  type="text"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  CV URL
                </label>
                <input
                  type="text"
                  name="cvUrl"
                  value={formData.cvUrl}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[12.5px] font-medium text-stone-500 mb-1.5">
                  National ID URL
                </label>
                <input
                  type="text"
                  name="nationalIdUrl"
                  value={formData.nationalIdUrl}
                  onChange={handleChange}
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="md:col-span-2 flex items-center gap-3">
                <input
                  id="availability"
                  type="checkbox"
                  name="availability"
                  checked={formData.availability}
                  onChange={handleChange}
                  className="h-4 w-4"
                />
                <label
                  htmlFor="availability"
                  className="text-[14px] text-stone-600"
                >
                  Currently available for work
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-6 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800 disabled:bg-red-300"
            >
              {saving ? "Saving..." : "Save profile"}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <form
            onSubmit={handleAddPortfolio}
            className="rounded-[28px] border border-stone-200 bg-white p-8"
          >
            <h2 className="text-[22px] font-bold tracking-tight text-[#111110]">
              Portfolio
            </h2>

            <div className="mt-5 space-y-3">
              <input
                type="text"
                placeholder="Project title"
                value={portfolioData.title}
                onChange={(e) =>
                  setPortfolioData((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <textarea
                placeholder="Project description"
                value={portfolioData.description}
                onChange={(e) =>
                  setPortfolioData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                rows={3}
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="text"
                placeholder="Project URL"
                value={portfolioData.projectUrl}
                onChange={(e) =>
                  setPortfolioData((prev) => ({
                    ...prev,
                    projectUrl: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={portfolioData.imageUrl}
                onChange={(e) =>
                  setPortfolioData((prev) => ({
                    ...prev,
                    imageUrl: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
            </div>

            <button
              type="submit"
              className="mt-4 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
            >
              Add portfolio item
            </button>

            <div className="mt-6 space-y-3">
              {freelancerProfile?.portfolios?.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[16px] bg-stone-50 p-4 text-[14px]"
                >
                  <p className="font-semibold text-[#111110]">{item.title}</p>
                  <p className="mt-1 text-stone-600">
                    {item.description || "No description"}
                  </p>
                </div>
              ))}
            </div>
          </form>

          <form
            onSubmit={handleAddEducation}
            className="rounded-[28px] border border-stone-200 bg-white p-8"
          >
            <h2 className="text-[22px] font-bold tracking-tight text-[#111110]">
              Education
            </h2>

            <div className="mt-5 space-y-3">
              <input
                type="text"
                placeholder="Institution"
                value={educationData.institution}
                onChange={(e) =>
                  setEducationData((prev) => ({
                    ...prev,
                    institution: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="text"
                placeholder="Qualification"
                value={educationData.qualification}
                onChange={(e) =>
                  setEducationData((prev) => ({
                    ...prev,
                    qualification: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="text"
                placeholder="Field of study"
                value={educationData.fieldOfStudy}
                onChange={(e) =>
                  setEducationData((prev) => ({
                    ...prev,
                    fieldOfStudy: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="number"
                  placeholder="Start year"
                  value={educationData.startYear}
                  onChange={(e) =>
                    setEducationData((prev) => ({
                      ...prev,
                      startYear: e.target.value,
                    }))
                  }
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
                />
                <input
                  type="number"
                  placeholder="End year"
                  value={educationData.endYear}
                  onChange={(e) =>
                    setEducationData((prev) => ({
                      ...prev,
                      endYear: e.target.value,
                    }))
                  }
                  className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
            >
              Add education
            </button>

            <div className="mt-6 space-y-3">
              {freelancerProfile?.education?.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[16px] bg-stone-50 p-4 text-[14px]"
                >
                  <p className="font-semibold text-[#111110]">
                    {item.qualification}
                  </p>
                  <p className="mt-1 text-stone-600">{item.institution}</p>
                </div>
              ))}
            </div>
          </form>

          <form
            onSubmit={handleAddCertification}
            className="rounded-[28px] border border-stone-200 bg-white p-8"
          >
            <h2 className="text-[22px] font-bold tracking-tight text-[#111110]">
              Certifications
            </h2>

            <div className="mt-5 space-y-3">
              <input
                type="text"
                placeholder="Certification name"
                value={certificationData.name}
                onChange={(e) =>
                  setCertificationData((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="text"
                placeholder="Issuer"
                value={certificationData.issuer}
                onChange={(e) =>
                  setCertificationData((prev) => ({
                    ...prev,
                    issuer: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="number"
                placeholder="Issue year"
                value={certificationData.issueYear}
                onChange={(e) =>
                  setCertificationData((prev) => ({
                    ...prev,
                    issueYear: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
              <input
                type="text"
                placeholder="Credential URL"
                value={certificationData.credentialUrl}
                onChange={(e) =>
                  setCertificationData((prev) => ({
                    ...prev,
                    credentialUrl: e.target.value,
                  }))
                }
                className="w-full rounded-[10px] border border-stone-200 px-4 py-3 text-[14px]"
              />
            </div>

            <button
              type="submit"
              className="mt-4 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
            >
              Add certification
            </button>

            <div className="mt-6 space-y-3">
              {freelancerProfile?.certifications?.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[16px] bg-stone-50 p-4 text-[14px]"
                >
                  <p className="font-semibold text-[#111110]">{item.name}</p>
                  <p className="mt-1 text-stone-600">
                    {item.issuer || "No issuer"}
                  </p>
                </div>
              ))}
            </div>
          </form>
        </div>
      </div>
    </DashboardShell>
  );
}
