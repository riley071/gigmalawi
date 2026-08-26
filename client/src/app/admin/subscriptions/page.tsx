"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import useAdminAccess from "@/hooks/useAdminAccess";
import { getAdminSubscriptions } from "@/lib/api";

export default function AdminSubscriptionsPage() {
  const { loading: authLoading } = useAdminAccess();
  const [items, setItems] = useState<
    Array<{
      id: string;
      plan: string;
      amount: number;
      status: string;
      checkoutReference?: string;
      user: { fullName: string; email: string };
    }>
  >([]);

  useEffect(() => {
    if (authLoading) return;
    const token = localStorage.getItem("token");
    if (token)
      getAdminSubscriptions(token).then((data) =>
        setItems(Array.isArray(data) ? data : []),
      );
  }, [authLoading]);

  return (
    <AdminShell
      title="Subscriptions"
      subtitle="Monitor plan selections and payment handoff status."
    >
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="grid grid-cols-[1.2fr_1fr_120px_120px] gap-4 border-b border-stone-100 bg-stone-50 px-5 py-3 text-xs font-bold uppercase tracking-wide text-stone-400">
          <span>Customer</span>
          <span>Reference</span>
          <span>Plan</span>
          <span>Status</span>
        </div>
        {items.length === 0 ? (
          <p className="p-8 text-sm text-stone-500">
            No subscription activity yet.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[1.2fr_1fr_120px_120px] gap-4 border-b border-stone-100 px-5 py-4 text-sm"
            >
              <div>
                <p className="font-semibold text-[#111110]">
                  {item.user.fullName}
                </p>
                <p className="text-xs text-stone-400">{item.user.email}</p>
              </div>
              <span className="truncate text-stone-500">
                {item.checkoutReference || "—"}
              </span>
              <span className="font-semibold">{item.plan}</span>
              <span className="text-amber-700">{item.status}</span>
            </div>
          ))
        )}
      </div>
    </AdminShell>
  );
}
