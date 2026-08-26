"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getMyContracts } from "@/lib/api";
import DashboardShell from "../dashboard/DashboardShell";

type Contract = {
  id: string;
  status: string;
  amount: number;
  startDate: string;
  endDate?: string | null;
  job?: {
    title: string;
    category?: string;
  };
  client?: {
    fullName: string;
    email: string;
  };
  freelancer?: {
    fullName: string;
    email: string;
  };
};

export default function ContractsPage() {
  const router = useRouter();
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContracts = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const data = await getMyContracts(token);

        if (Array.isArray(data)) {
          setContracts(data);
        } else {
          router.push("/login");
        }
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    loadContracts();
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

            <Link
              href="/dashboard"
              className="rounded-[10px] border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-[#111110]"
            >
              Dashboard
            </Link>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-6 pt-10 pb-6">
          <p className="text-[12px] uppercase tracking-[0.14em] text-red-700 font-semibold mb-3">
            Contracts
          </p>
          <h1
            className="text-[clamp(30px,4vw,48px)] leading-[1.04] tracking-[-2px] font-black text-[#111110]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Manage your contracts
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-stone-500">
            Review active work, completed contracts, and project terms in one
            place.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-16">
          {loading ? (
            <p className="text-stone-500">Loading contracts...</p>
          ) : contracts.length === 0 ? (
            <div className="rounded-[24px] border border-stone-200 bg-white p-8 text-stone-500">
              No contracts yet.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {contracts.map((contract) => (
                <div
                  key={contract.id}
                  className="rounded-[28px] border border-stone-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2
                      className="text-[24px] font-bold tracking-tight text-[#111110]"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {contract.job?.title || "Contract"}
                    </h2>

                    <span className="rounded-full bg-red-50 px-3 py-1 text-[12px] font-semibold text-red-700">
                      {contract.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-[14px] text-stone-600">
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Amount:
                      </span>{" "}
                      MWK {contract.amount?.toLocaleString()}
                    </p>
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Start date:
                      </span>{" "}
                      {new Date(contract.startDate).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Client:
                      </span>{" "}
                      {contract.client?.fullName || "N/A"}
                    </p>
                    <p>
                      <span className="font-semibold text-[#111110]">
                        Freelancer:
                      </span>{" "}
                      {contract.freelancer?.fullName || "N/A"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </DashboardShell>
  );
}
