"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  ScrollText,
  User,
  Wallet,
  MessageSquare,
  Bell,
  LogOut,
  Plus,
  Search,
} from "lucide-react";
import { ReactNode } from "react";

type UserRole = "CLIENT" | "FREELANCER" | "ADMIN" | string;

type DashboardShellProps = {
  children: ReactNode;
  role?: UserRole;
  title?: string;
  subtitle?: string;
};

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
  clientOnly?: boolean;
  freelancerOnly?: boolean;
};

export default function DashboardShell({
  children,
  role,
  title = "Dashboard",
  subtitle = "Manage your workspace",
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems: NavItem[] = [
    {
      label: "Overview",
      href: "/dashboard",
      icon: <LayoutDashboard size={16} />,
    },
    {
      label: "My Jobs",
      href: "/my-jobs",
      icon: <Briefcase size={16} />,
      clientOnly: true,
    },
    {
      label: "Post Job",
      href: "/jobs/new",
      icon: <Plus size={16} />,
      clientOnly: true,
    },
    {
      label: "Browse Jobs",
      href: "/jobs",
      icon: <Search size={16} />,
      freelancerOnly: true,
    },
    {
      label: "Proposals",
      href: "/proposals",
      icon: <FileText size={16} />,
    },
    {
      label: "Contracts",
      href: "/contracts",
      icon: <ScrollText size={16} />,
    },
    {
      label: "Messages",
      href: "/messages",
      icon: <MessageSquare size={16} />,
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: <Bell size={16} />,
    },
    {
      label: "Profile",
      href: "/profile",
      icon: <User size={16} />,
    },
    {
      label: "Earnings",
      href: "/earnings",
      icon: <Wallet size={16} />,
      freelancerOnly: true,
    },
  ];

  const filteredNav = navItems.filter((item) => {
    if (item.clientOnly && role !== "CLIENT") return false;
    if (item.freelancerOnly && role !== "FREELANCER") return false;
    return true;
  });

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
      </header>

      <div className="mx-auto max-w-[1600px] px-6 py-8 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-[24px] border border-stone-200 bg-white p-4 h-fit sticky top-24">
          <p className="px-3 pb-3 text-[11px] uppercase tracking-[0.16em] text-stone-400 font-semibold">
            Workspace
          </p>

          <nav className="space-y-1">
            {filteredNav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));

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
              Premium workspace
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
