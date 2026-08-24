"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminContracts } from "@/lib/api";
import useAdminAccess from "@/hooks/useAdminAccess";

type AdminContract = {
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
  proposal?: {
    bidAmount: number;
    deliveryTime: number;
    status: string;
  };
};

export default function AdminContractsPage() {
  const { loading } = useAdminAccess();
  const [contracts, setContracts] = useState<AdminContract[]>([]);

  useEffect(() => {
    const loadContracts = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      const data = await getAdminContracts(token);
      setContracts(Array.isArray(data) ? data : []);
    };

    if (!loading) {
      loadContracts();
    }
  }, [loading]);

  if (loading) {
    return <main className="min-h-screen bg-[#f6f3ef] p-10">Loading...</main>;
  }

  return (
    <AdminShell
      title="Contracts"
      subtitle="Track active and completed contracts across the platform."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {contracts.map((contract) => (
          <div
            key={contract.id}
            className="rounded-[28px] border border-stone-200 bg-white p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[24px] font-bold tracking-tight text-[#111110]">
                {contract.job?.title || "Contract"}
              </h2>

              <span className="rounded-full bg-red-50 px-3 py-1 text-[12px] font-semibold text-red-700">
                {contract.status}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-[14px] text-stone-600">
              <p>
                <span className="font-semibold text-[#111110]">Amount:</span>{" "}
                MWK {contract.amount?.toLocaleString()}
              </p>
              <p>
                <span className="font-semibold text-[#111110]">
                  Start date:
                </span>{" "}
                {new Date(contract.startDate).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold text-[#111110]">Client:</span>{" "}
                {contract.client?.fullName || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-[#111110]">
                  Freelancer:
                </span>{" "}
                {contract.freelancer?.fullName || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-[#111110]">
                  Proposal bid:
                </span>{" "}
                MWK {contract.proposal?.bidAmount?.toLocaleString() || "N/A"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
