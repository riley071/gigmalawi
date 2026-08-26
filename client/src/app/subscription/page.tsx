"use client";

import { useEffect, useState } from "react";
import { Check, CreditCard, Loader2 } from "lucide-react";
import DashboardShell from "../dashboard/DashboardShell";
import {
  createSubscriptionCheckout,
  getMySubscription,
  getSubscriptionPlans,
} from "@/lib/api";

type Plan = {
  id: string;
  name: string;
  amount: number;
  currency: string;
  interval: string;
};

type Subscription = {
  plan: string;
  status: string;
  checkoutReference?: string;
  amount: number;
} | null;

export default function SubscriptionPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [subscription, setSubscription] = useState<Subscription>(null);
  const [selected, setSelected] = useState("GROWTH");
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      const [planData, current] = await Promise.all([
        getSubscriptionPlans(),
        getMySubscription(token),
      ]);
      setPlans(Array.isArray(planData) ? planData : []);
      setSubscription(current);
      setLoading(false);
    };
    load();
  }, []);

  const startCheckout = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setCheckoutLoading(true);
    const result = await createSubscriptionCheckout(token, selected);
    setMessage(result.message || "Checkout intent created.");
    if (result.checkoutReference) {
      setSubscription({
        plan: selected,
        status: "PENDING",
        amount: plans.find((p) => p.id === selected)?.amount || 0,
        checkoutReference: result.checkoutReference,
      });
    }
    setCheckoutLoading(false);
  };

  return (
    <DashboardShell
      title="Choose your plan"
      subtitle="Give your hiring workflow more reach and control."
    >
      {loading ? (
        <div className="py-16 text-center text-stone-500">Loading plans…</div>
      ) : (
        <div className="space-y-6">
          {subscription && (
            <div className="border border-amber-200 bg-amber-50 rounded-2xl p-4 text-sm text-amber-800">
              Current checkout: <strong>{subscription.plan}</strong> ·{" "}
              {subscription.status}.{" "}
              {subscription.checkoutReference && (
                <span>Reference: {subscription.checkoutReference}</span>
              )}
            </div>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => {
              const active = selected === plan.id;
              return (
                <button
                  key={plan.id}
                  onClick={() => plan.amount && setSelected(plan.id)}
                  disabled={!plan.amount}
                  className={`text-left rounded-2xl border p-6 transition ${active ? "border-red-700 ring-2 ring-red-100" : "border-stone-200 bg-white hover:border-red-300"} ${!plan.amount ? "opacity-75" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#111110]">
                      {plan.name}
                    </span>
                    {active && <Check size={18} className="text-red-700" />}
                  </div>
                  <p className="mt-5 text-3xl font-black text-[#111110]">
                    {plan.amount
                      ? `MWK ${plan.amount.toLocaleString()}`
                      : "Free"}
                  </p>
                  <p className="mt-1 text-xs text-stone-400">
                    per {plan.interval}
                  </p>
                  <ul className="mt-6 space-y-2 text-sm text-stone-600">
                    <li>Priority hiring visibility</li>
                    <li>Recruitment workspace tools</li>
                    <li>Local payment support</li>
                  </ul>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-[#111110] p-5 text-white">
            <div>
              <p className="font-bold">Ready to hire with confidence?</p>
              <p className="mt-1 text-sm text-white/50">
                PayChangu checkout will be connected using the generated
                reference.
              </p>
            </div>
            <button
              onClick={startCheckout}
              disabled={checkoutLoading}
              className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-5 py-3 text-sm font-semibold hover:bg-red-600 disabled:opacity-60"
            >
              {checkoutLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <CreditCard size={16} />
              )}{" "}
              Start checkout
            </button>
          </div>
          {message && <p className="text-sm text-emerald-700">{message}</p>}
        </div>
      )}
    </DashboardShell>
  );
}
