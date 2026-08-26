"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BadgeCheck,
  Users,
  Briefcase,
  ScrollText,
  LogOut,
  ShieldCheck,
  CreditCard,
  BookOpen,
} from "lucide-react";
import { ReactNode } from "react";

type AdminShellProps = {
  children: ReactNode;
  title: string;
  subtitle?: string;
};

export default function AdminShell({
  children,
  title,
  subtitle = "Manage GigMalawi platform operations",
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    {
      label: "Overview",
      href: "/admin",
      icon: <LayoutDashboard size={16} />,
    },
    {
      label: "Verifications",
      href: "/admin/verifications",
      icon: <BadgeCheck size={16} />,
    },
    {
      label: "Users",
      href: "/admin/users",
      icon: <Users size={16} />,
    },
    {
      label: "Jobs",
      href: "/admin/jobs",
      icon: <Briefcase size={16} />,
    },
    {
      label: "Contracts",
      href: "/admin/contracts",
      icon: <ScrollText size={16} />,
    },
    {
      label: "Subscriptions",
      href: "/admin/subscriptions",
      icon: <CreditCard size={16} />,
    },
    {
      label: "Blog content",
      href: "/admin/blog",
      icon: <BookOpen size={16} />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <main
      className="min-h-screen bg-[#f6f3ef]"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#f9f7f4]/90 backdrop-blur">
        <div className="mx-auto max-w-[1600px] px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-700 flex-shrink-0" />
            <span
              className="text-[22px] font-bold tracking-tight text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Gig<span className="text-red-700">Malawi</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2">
              <ShieldCheck size={15} className="text-red-700" />
              <span className="text-[13px] font-semibold text-[#111110]">
                Admin Panel
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-[10px] bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
            >
              <span className="inline-flex items-center gap-2">
                <LogOut size={15} />
                Logout
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-6 py-8 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-[24px] border border-stone-200 bg-white p-4 h-fit sticky top-24">
          <p className="px-3 pb-3 text-[11px] uppercase tracking-[0.16em] text-stone-400 font-semibold">
            Administration
          </p>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-[12px] px-3 py-3 text-[14px] transition ${
                    active
                      ? "bg-red-700 text-white font-semibold"
                      : "text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  <span className={active ? "text-white" : "text-stone-400"}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0">
          <div className="mb-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-red-700 font-semibold mb-2">
              Secure admin workspace
            </p>
            <h1
              className="text-[clamp(28px,3vw,40px)] font-black tracking-[-1.2px] leading-[1.05] text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {title}
            </h1>
            <p className="mt-2 text-[14.5px] text-stone-500">{subtitle}</p>
          </div>

          {children}
        </section>
      </div>
    </main>
  );
}
