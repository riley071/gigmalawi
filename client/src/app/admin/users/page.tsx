"use client";

import { useEffect, useState, useMemo } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminUsers, updateAdminUserStatus } from "@/lib/api";
import useAdminAccess from "@/hooks/useAdminAccess";
import {
  Users,
  MapPin,
  Briefcase,
  Building2,
  ShieldCheck,
  ShieldOff,
  CheckCircle2,
  AlertTriangle,
  Ban,
  Search,
  CalendarDays,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  X,
  RefreshCw,
} from "lucide-react";

type AdminUser = {
  id: string;
  fullName: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  freelancerProfile?: {
    verificationStatus?: string;
    professionalTitle?: string | null;
    location?: string | null;
  } | null;
  clientProfile?: {
    companyName?: string | null;
    location?: string | null;
  } | null;
};

type SortKey = "fullName" | "email" | "role" | "status" | "createdAt";
type SortDir = "asc" | "desc";

const STATUS_CONFIG: Record<
  string,
  { label: string; dot: string; badge: string }
> = {
  ACTIVE: {
    label: "Active",
    dot: "bg-emerald-500",
    badge: "bg-emerald-50 border-emerald-200 text-emerald-700",
  },
  SUSPENDED: {
    label: "Suspended",
    dot: "bg-amber-500",
    badge: "bg-amber-50 border-amber-200 text-amber-700",
  },
  BANNED: {
    label: "Banned",
    dot: "bg-red-500",
    badge: "bg-red-50 border-red-200 text-red-700",
  },
};

const ROLE_CONFIG: Record<string, string> = {
  FREELANCER: "bg-violet-50 border-violet-200 text-violet-700",
  CLIENT: "bg-blue-50 border-blue-200 text-blue-700",
  ADMIN: "bg-stone-100 border-stone-300 text-stone-600",
};

const AVATAR_COLORS = [
  "bg-red-600",
  "bg-stone-700",
  "bg-amber-600",
  "bg-emerald-700",
  "bg-blue-600",
  "bg-violet-600",
];

function getAvatarColor(name: string) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

function SortIcon({
  col,
  sortKey,
  sortDir,
}: {
  col: SortKey;
  sortKey: SortKey;
  sortDir: SortDir;
}) {
  if (col !== sortKey)
    return <ChevronsUpDown size={12} className="text-stone-300" />;
  return sortDir === "asc" ? (
    <ChevronUp size={12} className="text-[#111110]" />
  ) : (
    <ChevronDown size={12} className="text-[#111110]" />
  );
}

function ActionButton({
  onClick,
  disabled,
  loading,
  variant,
  icon,
  label,
}: {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
  variant: "active" | "suspend" | "ban";
  icon: React.ReactNode;
  label: string;
}) {
  const styles = {
    active:
      "border-stone-200 bg-white text-stone-600 hover:bg-stone-50 hover:text-emerald-700",
    suspend: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
    ban: "border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={`inline-flex items-center gap-1.5 rounded-[7px] border px-2.5 py-1.5 text-[11.5px] font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed ${styles[variant]}`}
    >
      {loading ? <RefreshCw size={11} className="animate-spin" /> : icon}
      {label}
    </button>
  );
}

export default function AdminUsersPage() {
  const { loading: authLoading } = useAdminAccess();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(
    null,
  );
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 15;

  const loadUsers = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setUsersLoading(true);
    try {
      const data = await getAdminUsers(token);
      setUsers(Array.isArray(data) ? data : []);
    } catch {
      setUsers([]);
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) loadUsers();
  }, [authLoading]);

  const handleStatusChange = async (
    userId: string,
    status: "ACTIVE" | "SUSPENDED" | "BANNED",
  ) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setActionLoading(`${userId}-${status}`);
    setMessage(null);
    try {
      const res = await updateAdminUserStatus(token, userId, status);
      setMessage({ text: res.message || "Status updated.", ok: true });
      await loadUsers();
      setTimeout(() => setMessage(null), 4000);
    } catch {
      setMessage({ text: "Failed to update status.", ok: false });
    } finally {
      setActionLoading(null);
    }
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users
      .filter((u) => {
        const matchRole = roleFilter === "All" || u.role === roleFilter;
        const matchStatus = statusFilter === "All" || u.status === statusFilter;
        const matchSearch =
          !q ||
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q);
        return matchRole && matchStatus && matchSearch;
      })
      .sort((a, b) => {
        let av = a[sortKey] as string;
        let bv = b[sortKey] as string;
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
  }, [users, search, roleFilter, statusFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Summary counts
  const counts = useMemo(
    () => ({
      total: users.length,
      active: users.filter((u) => u.status === "ACTIVE").length,
      suspended: users.filter((u) => u.status === "SUSPENDED").length,
      banned: users.filter((u) => u.status === "BANNED").length,
      freelancers: users.filter((u) => u.role === "FREELANCER").length,
      clients: users.filter((u) => u.role === "CLIENT").length,
    }),
    [users],
  );

  if (authLoading) {
    return (
      <main className="min-h-screen bg-[#f6f3ef] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-stone-200 border-t-red-700 animate-spin" />
          <p className="text-[13px] text-stone-400 font-medium">Loading…</p>
        </div>
      </main>
    );
  }

  const COL_HEADERS: { key: SortKey; label: string; width: string }[] = [
    { key: "fullName", label: "User", width: "w-[28%]" },
    { key: "role", label: "Role", width: "w-[12%]" },
    { key: "status", label: "Status", width: "w-[12%]" },
    { key: "createdAt", label: "Joined", width: "w-[14%]" },
    { key: "email", label: "Detail", width: "w-[18%]" },
  ];

  return (
    <AdminShell
      title="Users"
      subtitle="Review platform users and manage account status."
    >
      {/* Toast */}
      {message && (
        <div
          className={`mb-4 flex items-center justify-between gap-3 rounded-[10px] border px-4 py-2.5 text-[13px] font-medium ${
            message.ok
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <div className="flex items-center gap-2">
            {message.ok ? (
              <CheckCircle2 size={14} />
            ) : (
              <AlertTriangle size={14} />
            )}
            {message.text}
          </div>
          <button onClick={() => setMessage(null)}>
            <X size={13} />
          </button>
        </div>
      )}

      {/* Summary stat pills */}
      {!usersLoading && (
        <div className="mb-5 flex flex-wrap gap-2">
          {[
            {
              label: "Total",
              val: counts.total,
              color: "text-stone-600",
              bg: "bg-white border-stone-200",
            },
            {
              label: "Active",
              val: counts.active,
              color: "text-emerald-700",
              bg: "bg-emerald-50 border-emerald-200",
            },
            {
              label: "Suspended",
              val: counts.suspended,
              color: "text-amber-700",
              bg: "bg-amber-50 border-amber-200",
            },
            {
              label: "Banned",
              val: counts.banned,
              color: "text-red-700",
              bg: "bg-red-50 border-red-200",
            },
            {
              label: "Freelancers",
              val: counts.freelancers,
              color: "text-violet-700",
              bg: "bg-violet-50 border-violet-200",
            },
            {
              label: "Clients",
              val: counts.clients,
              color: "text-blue-700",
              bg: "bg-blue-50 border-blue-200",
            },
          ].map((s) => (
            <div
              key={s.label}
              className={`flex items-center gap-2 rounded-[8px] border px-3 py-1.5 ${s.bg}`}
            >
              <span
                className={`text-[11px] font-bold uppercase tracking-wide ${s.color}`}
              >
                {s.label}
              </span>
              <span className={`text-[14px] font-black ${s.color}`}>
                {s.val}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Filters row */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-[9px] px-3 py-2 w-56">
          <Search size={13} className="text-stone-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search name or email…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="flex-1 bg-transparent text-[13px] text-stone-700 placeholder-stone-400 outline-none"
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <X size={12} className="text-stone-400" />
            </button>
          )}
        </div>

        {/* Role filter */}
        <div className="flex items-center bg-white border border-stone-200 rounded-[9px] overflow-hidden">
          {["All", "FREELANCER", "CLIENT", "ADMIN"].map((r) => (
            <button
              key={r}
              onClick={() => {
                setRoleFilter(r);
                setPage(1);
              }}
              className={`px-3 py-2 text-[11.5px] font-bold transition-all border-r border-stone-100 last:border-0 ${
                roleFilter === r
                  ? "bg-[#111110] text-white"
                  : "text-stone-500 hover:bg-stone-50"
              }`}
            >
              {r === "All"
                ? "All roles"
                : r.charAt(0) + r.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="flex items-center bg-white border border-stone-200 rounded-[9px] overflow-hidden">
          {["All", "ACTIVE", "SUSPENDED", "BANNED"].map((s) => (
            <button
              key={s}
              onClick={() => {
                setStatusFilter(s);
                setPage(1);
              }}
              className={`px-3 py-2 text-[11.5px] font-bold transition-all border-r border-stone-100 last:border-0 ${
                statusFilter === s
                  ? "bg-[#111110] text-white"
                  : "text-stone-500 hover:bg-stone-50"
              }`}
            >
              {s === "All"
                ? "All status"
                : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <button
          onClick={loadUsers}
          className="ml-auto flex items-center gap-1.5 rounded-[9px] border border-stone-200 bg-white px-3 py-2 text-[12px] font-semibold text-stone-500 hover:text-[#111110] hover:border-stone-300 transition-all"
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {/* Result count */}
      <p className="text-[11.5px] text-stone-400 font-medium mb-3">
        {usersLoading ? (
          "Loading…"
        ) : (
          <>
            Showing{" "}
            <span className="text-[#111110] font-bold">
              {(page - 1) * PER_PAGE + 1}–
              {Math.min(page * PER_PAGE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="text-[#111110] font-bold">{filtered.length}</span>{" "}
            users
          </>
        )}
      </p>

      {/* Table */}
      <div className="rounded-[16px] border border-stone-200 bg-white overflow-hidden">
        {/* Table header */}
        <div
          className="grid border-b border-stone-100 bg-[#f9f8f6] px-5 py-2.5"
          style={{ gridTemplateColumns: "28% 12% 12% 14% 1fr auto" }}
        >
          {COL_HEADERS.map((col) => (
            <button
              key={col.key}
              onClick={() => handleSort(col.key)}
              className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.12em] font-bold text-stone-400 hover:text-[#111110] transition-colors text-left"
            >
              {col.label}
              <SortIcon col={col.key} sortKey={sortKey} sortDir={sortDir} />
            </button>
          ))}
          <div className="text-[10.5px] uppercase tracking-[0.12em] font-bold text-stone-400 text-right">
            Actions
          </div>
        </div>

        {/* Rows */}
        {usersLoading ? (
          <div className="divide-y divide-stone-100">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="grid px-5 py-3.5 animate-pulse"
                style={{ gridTemplateColumns: "28% 12% 12% 14% 1fr auto" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-stone-100 flex-shrink-0" />
                  <div className="space-y-1.5">
                    <div className="h-2.5 bg-stone-100 rounded w-24" />
                    <div className="h-2 bg-stone-100 rounded w-32" />
                  </div>
                </div>
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="flex items-center">
                    <div className="h-5 bg-stone-100 rounded w-14" />
                  </div>
                ))}
                <div className="flex items-center justify-end gap-1.5">
                  {[...Array(3)].map((_, j) => (
                    <div
                      key={j}
                      className="h-6 w-16 bg-stone-100 rounded-[7px]"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-3">
              <Users size={18} className="text-stone-400" />
            </div>
            <p
              className="text-[14px] font-bold text-[#111110]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              No users found
            </p>
            <p className="mt-1 text-[12.5px] text-stone-400">
              Try adjusting your filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {paginated.map((user) => {
              const statusCfg =
                STATUS_CONFIG[user.status] ?? STATUS_CONFIG.ACTIVE;
              const roleCls = ROLE_CONFIG[user.role] ?? ROLE_CONFIG.ADMIN;
              const isActing = actionLoading !== null;
              const isExpanded = expandedId === user.id;
              const detail =
                user.role === "FREELANCER"
                  ? user.freelancerProfile?.professionalTitle ||
                    user.freelancerProfile?.location ||
                    "—"
                  : user.clientProfile?.companyName ||
                    user.clientProfile?.location ||
                    "—";

              return (
                <div
                  key={user.id}
                  className={`transition-colors ${isExpanded ? "bg-stone-50" : "hover:bg-[#fafaf9]"}`}
                >
                  {/* Main row */}
                  <div
                    className="grid px-5 py-3 cursor-pointer"
                    style={{ gridTemplateColumns: "28% 12% 12% 14% 1fr auto" }}
                    onClick={() => setExpandedId(isExpanded ? null : user.id)}
                  >
                    {/* User */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-full ${getAvatarColor(user.fullName)} text-white flex items-center justify-center text-[12px] font-bold flex-shrink-0`}
                      >
                        {user.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#111110] truncate leading-tight">
                          {user.fullName}
                        </p>
                        <p className="text-[11.5px] text-stone-400 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {/* Role */}
                    <div className="flex items-center">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10.5px] font-bold ${roleCls}`}
                      >
                        {user.role === "FREELANCER"
                          ? "Freelancer"
                          : user.role === "CLIENT"
                            ? "Client"
                            : user.role}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusCfg.dot}`}
                      />
                      <span className="text-[12.5px] font-semibold text-stone-600">
                        {statusCfg.label}
                      </span>
                    </div>

                    {/* Joined */}
                    <div className="flex items-center">
                      <span className="text-[12.5px] text-stone-500">
                        {new Date(user.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "2-digit",
                        })}
                      </span>
                    </div>

                    {/* Detail */}
                    <div className="flex items-center min-w-0 pr-4">
                      <span className="text-[12.5px] text-stone-400 truncate">
                        {detail}
                      </span>
                    </div>

                    {/* Actions */}
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ActionButton
                        onClick={() => handleStatusChange(user.id, "ACTIVE")}
                        disabled={isActing || user.status === "ACTIVE"}
                        loading={actionLoading === `${user.id}-ACTIVE`}
                        variant="active"
                        icon={<CheckCircle2 size={11} />}
                        label="Activate"
                      />
                      <ActionButton
                        onClick={() => handleStatusChange(user.id, "SUSPENDED")}
                        disabled={isActing || user.status === "SUSPENDED"}
                        loading={actionLoading === `${user.id}-SUSPENDED`}
                        variant="suspend"
                        icon={<AlertTriangle size={11} />}
                        label="Suspend"
                      />
                      <ActionButton
                        onClick={() => handleStatusChange(user.id, "BANNED")}
                        disabled={isActing || user.status === "BANNED"}
                        loading={actionLoading === `${user.id}-BANNED`}
                        variant="ban"
                        icon={<Ban size={11} />}
                        label="Ban"
                      />
                    </div>
                  </div>

                  {/* Expanded detail row */}
                  {isExpanded && (
                    <div className="px-5 pb-4 pt-1 border-t border-stone-100 bg-stone-50">
                      <div className="flex flex-wrap gap-4 text-[12.5px]">
                        <div className="flex items-center gap-1.5 text-stone-500">
                          <CalendarDays size={12} className="text-stone-400" />
                          Joined{" "}
                          {new Date(user.createdAt).toLocaleDateString(
                            "en-GB",
                            { day: "numeric", month: "long", year: "numeric" },
                          )}
                        </div>

                        {user.role === "FREELANCER" && (
                          <>
                            {user.freelancerProfile?.professionalTitle && (
                              <div className="flex items-center gap-1.5 text-stone-500">
                                <Briefcase
                                  size={12}
                                  className="text-stone-400"
                                />
                                {user.freelancerProfile.professionalTitle}
                              </div>
                            )}
                            {user.freelancerProfile?.location && (
                              <div className="flex items-center gap-1.5 text-stone-500">
                                <MapPin size={12} className="text-stone-400" />
                                {user.freelancerProfile.location}
                              </div>
                            )}
                            <div className="flex items-center gap-1.5">
                              {user.freelancerProfile?.verificationStatus ===
                              "VERIFIED" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-bold">
                                  <ShieldCheck size={10} /> Verified
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-stone-500 text-[10.5px] font-bold">
                                  <ShieldOff size={10} />{" "}
                                  {user.freelancerProfile?.verificationStatus ||
                                    "Unverified"}
                                </span>
                              )}
                            </div>
                          </>
                        )}

                        {user.role === "CLIENT" && (
                          <>
                            {user.clientProfile?.companyName && (
                              <div className="flex items-center gap-1.5 text-stone-500">
                                <Building2
                                  size={12}
                                  className="text-stone-400"
                                />
                                {user.clientProfile.companyName}
                              </div>
                            )}
                            {user.clientProfile?.location && (
                              <div className="flex items-center gap-1.5 text-stone-500">
                                <MapPin size={12} className="text-stone-400" />
                                {user.clientProfile.location}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination footer */}
        {!usersLoading && filtered.length > PER_PAGE && (
          <div className="flex items-center justify-between border-t border-stone-100 px-5 py-3 bg-[#f9f8f6]">
            <p className="text-[12px] text-stone-400">
              Page <span className="font-bold text-[#111110]">{page}</span> of{" "}
              <span className="font-bold text-[#111110]">{totalPages}</span>
            </p>
            <div className="flex gap-1.5">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-[7px] border border-stone-200 bg-white text-[12px] font-semibold text-stone-500 hover:text-[#111110] hover:border-stone-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ← Prev
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p =
                  totalPages <= 5
                    ? i + 1
                    : Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-[7px] text-[12px] font-bold transition-all ${
                      p === page
                        ? "bg-[#111110] text-white border border-[#111110]"
                        : "border border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 rounded-[7px] border border-stone-200 bg-white text-[12px] font-semibold text-stone-500 hover:text-[#111110] hover:border-stone-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
