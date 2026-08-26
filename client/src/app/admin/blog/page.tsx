"use client";

import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import useAdminAccess from "@/hooks/useAdminAccess";

const articles = [
  {
    title: "How to win more clients as a freelancer in Malawi",
    category: "Freelancer Tips",
    status: "Published",
    href: "/blog/how-to-win-more-freelance-clients-in-malawi",
  },
  {
    title: "How escrow payments protect you on GigMalawi",
    category: "Platform Guide",
    status: "Published",
    href: "/blog/escrow-payments-explained",
  },
];

export default function AdminBlogPage() {
  const { loading } = useAdminAccess();
  if (loading) return null;
  return (
    <AdminShell
      title="Blog content"
      subtitle="Review the platform's published knowledge library."
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <div>
            <h2 className="font-bold text-[#111110]">Published articles</h2>
            <p className="mt-1 text-sm text-stone-500">
              Content is currently managed in the application source.
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {articles.length} live
          </span>
        </div>
        <div className="divide-y divide-stone-100">
          {articles.map((article) => (
            <div
              key={article.href}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div>
                <p className="font-semibold text-[#111110]">{article.title}</p>
                <p className="mt-1 text-xs text-stone-400">
                  {article.category} · {article.status}
                </p>
              </div>
              <Link
                href={article.href}
                target="_blank"
                className="text-sm font-semibold text-red-700"
              >
                View article
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
