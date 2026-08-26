"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMyJobs } from "@/lib/api";
import Link from "next/link";
import DashboardShell from "../dashboard/DashboardShell";

type Job = {
  id: string;
  title: string;
  description: string;
  budget: number;
  category: string;
  deadline: string;
  status: string;
  skillsRequired?: string | null;
  experienceLevel?: string | null;
};

export default function MyJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyJobs = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const data = await getMyJobs(token);

        if (Array.isArray(data)) {
          setJobs(data);
        } else if (data.message) {
          router.push("/login");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyJobs();
  }, [router]);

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

            <div className="flex items-center gap-3">
              <Link
                href="/jobs/new"
                className="rounded-[10px] bg-red-700 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Post new job
              </Link>
              <Link
                href="/dashboard"
                className="rounded-[10px] border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-[#111110]"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-6 pt-10 pb-6">
          <p className="text-[12px] uppercase tracking-[0.14em] text-red-700 font-semibold mb-3">
            Client workspace
          </p>
          <h1
            className="text-[clamp(32px,4vw,52px)] leading-[1.02] tracking-[-2px] font-black text-[#111110]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Your posted jobs
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-stone-500">
            Manage opportunities, review status, and keep track of the work
            you've published on GigMalawi.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-16">
          {loading ? (
            <p className="text-stone-500">Loading your jobs...</p>
          ) : jobs.length === 0 ? (
            <div className="rounded-[24px] border border-stone-200 bg-white p-8">
              <h2
                className="text-[28px] font-bold tracking-tight text-[#111110]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                No jobs yet
              </h2>
              <p className="mt-3 text-[14px] text-stone-500">
                You have not posted any jobs yet.
              </p>
              <Link
                href="/jobs/new"
                className="inline-block mt-5 rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white"
              >
                Create your first job
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-[28px] border border-stone-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-red-50 px-3 py-1 text-[12px] font-semibold text-red-700">
                      {job.category}
                    </span>
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-[12px] font-medium text-stone-600">
                      {job.status}
                    </span>
                  </div>

                  <h2
                    className="mt-4 text-[24px] leading-tight font-bold tracking-tight text-[#111110]"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {job.title}
                  </h2>

                  <p className="mt-3 text-[14px] leading-[1.8] text-stone-500">
                    {job.description}
                  </p>

                  <div className="mt-5 space-y-2 text-[13px] text-stone-500">
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Budget:
                      </span>{" "}
                      MWK {job.budget.toLocaleString()}
                    </p>
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Deadline:
                      </span>{" "}
                      {new Date(job.deadline).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Level:
                      </span>{" "}
                      {job.experienceLevel || "Not specified"}
                    </p>
                  </div>

                  <Link
                    href={`/my-jobs/${job.id}/proposals`}
                    className="inline-block mt-5 rounded-[10px] bg-red-700 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    View proposals
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </DashboardShell>
  );
}
