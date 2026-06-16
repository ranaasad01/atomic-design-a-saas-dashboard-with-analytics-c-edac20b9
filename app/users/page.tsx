"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, UserMinus, Search, Filter, ChevronUp, ChevronDown, ArrowUpDown, Mail, Calendar, DollarSign, TrendingUp } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { BRAND_COLORS } from "@/lib/data";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const userGrowthData = [
  { name: "Jan", users: 1240 },
  { name: "Feb", users: 1580 },
  { name: "Mar", users: 1920 },
  { name: "Apr", users: 2340 },
  { name: "May", users: 2780 },
  { name: "Jun", users: 3120 },
  { name: "Jul", users: 3560 },
  { name: "Aug", users: 4010 },
  { name: "Sep", users: 4480 },
  { name: "Oct", users: 4920 },
  { name: "Nov", users: 5340 },
  { name: "Dec", users: 5870 },
];

type UserStatus = "active" | "inactive" | "churned" | "trial";
type UserPlan = "Starter" | "Pro" | "Business" | "Enterprise";

interface MockUser {
  id: string;
  name: string;
  email: string;
  plan: UserPlan;
  status: UserStatus;
  joined: string;
  mrr: number;
  avatar: string;
  location: string;
}

const MOCK_USERS: MockUser[] = [
  { id: "u001", name: "Sophia Hartwell", email: "sophia.hartwell@acme.io", plan: "Enterprise", status: "active", joined: "2023-01-14", mrr: 1200, avatar: "SH", location: "San Francisco, CA" },
  { id: "u002", name: "Marcus Chen", email: "m.chen@techbridge.com", plan: "Pro", status: "active", joined: "2023-02-28", mrr: 79, avatar: "MC", location: "Austin, TX" },
  { id: "u003", name: "Priya Nair", email: "priya@nairlabs.dev", plan: "Business", status: "active", joined: "2023-03-05", mrr: 299, avatar: "PN", location: "New York, NY" },
  { id: "u004", name: "James Okafor", email: "james.okafor@growthco.io", plan: "Starter", status: "trial", joined: "2024-11-01", mrr: 0, avatar: "JO", location: "Chicago, IL" },
  { id: "u005", name: "Elena Vasquez", email: "elena.v@pixelcraft.studio", plan: "Pro", status: "active", joined: "2023-05-19", mrr: 79, avatar: "EV", location: "Los Angeles, CA" },
  { id: "u006", name: "Liam Thornton", email: "liam@thorntonventures.com", plan: "Enterprise", status: "active", joined: "2022-11-30", mrr: 1200, avatar: "LT", location: "Boston, MA" },
  { id: "u007", name: "Aisha Kamara", email: "aisha.k@dataflow.ai", plan: "Business", status: "inactive", joined: "2023-07-22", mrr: 299, avatar: "AK", location: "Seattle, WA" },
  { id: "u008", name: "Noah Bergmann", email: "noah@bergmann.dev", plan: "Starter", status: "active", joined: "2024-01-09", mrr: 29, avatar: "NB", location: "Denver, CO" },
  { id: "u009", name: "Chloe Dupont", email: "chloe.dupont@luminary.fr", plan: "Pro", status: "churned", joined: "2023-04-11", mrr: 0, avatar: "CD", location: "Miami, FL" },
  { id: "u010", name: "Raj Patel", email: "raj.patel@scalehq.com", plan: "Enterprise", status: "active", joined: "2022-09-15", mrr: 1200, avatar: "RP", location: "San Jose, CA" },
  { id: "u011", name: "Ingrid Solberg", email: "ingrid@solberg.no", plan: "Business", status: "active", joined: "2023-08-03", mrr: 299, avatar: "IS", location: "Portland, OR" },
  { id: "u012", name: "Kwame Asante", email: "kwame@asante.tech", plan: "Starter", status: "trial", joined: "2024-11-18", mrr: 0, avatar: "KA", location: "Atlanta, GA" },
  { id: "u013", name: "Mei Lin", email: "mei.lin@cloudnine.io", plan: "Pro", status: "active", joined: "2023-10-27", mrr: 79, avatar: "ML", location: "San Francisco, CA" },
  { id: "u014", name: "Diego Reyes", email: "diego.reyes@launchpad.mx", plan: "Business", status: "churned", joined: "2023-02-14", mrr: 0, avatar: "DR", location: "Houston, TX" },
  { id: "u015", name: "Fatima Al-Hassan", email: "fatima@alhassan.ae", plan: "Enterprise", status: "active", joined: "2023-06-01", mrr: 1200, avatar: "FA", location: "Phoenix, AZ" },
  { id: "u016", name: "Oliver Müller", email: "oliver.m@stackwise.de", plan: "Pro", status: "inactive", joined: "2023-09-14", mrr: 79, avatar: "OM", location: "Nashville, TN" },
  { id: "u017", name: "Yuki Tanaka", email: "yuki.tanaka@nexusapp.jp", plan: "Business", status: "active", joined: "2024-02-20", mrr: 299, avatar: "YT", location: "San Diego, CA" },
  { id: "u018", name: "Amara Diallo", email: "amara@diallo.co", plan: "Starter", status: "active", joined: "2024-03-08", mrr: 29, avatar: "AD", location: "Columbus, OH" },
  { id: "u019", name: "Sebastian Kowalski", email: "seb.k@devhive.pl", plan: "Pro", status: "active", joined: "2024-04-15", mrr: 79, avatar: "SK", location: "Minneapolis, MN" },
  { id: "u020", name: "Nadia Petrov", email: "nadia.p@metrics.ru", plan: "Enterprise", status: "active", joined: "2023-12-01", mrr: 1200, avatar: "NP", location: "Charlotte, NC" },
];

// ─── KPI Data ────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    label: "Total Users",
    value: "5,870",
    change: 12.4,
    icon: Users,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/20",
  },
  {
    label: "New This Month",
    value: "530",
    change: 8.7,
    icon: UserPlus,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/20",
  },
  {
    label: "Churned",
    value: "42",
    change: -3.2,
    icon: UserMinus,
    color: "from-rose-500 to-pink-600",
    glow: "shadow-rose-500/20",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<UserStatus, string> = {
  active: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
  inactive: "bg-slate-500/15 text-slate-400 border border-slate-500/25",
  churned: "bg-rose-500/15 text-rose-400 border border-rose-500/25",
  trial: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
};

const PLAN_STYLES: Record<UserPlan, string> = {
  Starter: "bg-slate-700/50 text-slate-300",
  Pro: "bg-indigo-500/15 text-indigo-300",
  Business: "bg-violet-500/15 text-violet-300",
  Enterprise: "bg-amber-500/15 text-amber-300",
};

const AVATAR_COLORS = [
  "from-indigo-500 to-violet-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-cyan-500 to-blue-600",
  "from-fuchsia-500 to-purple-600",
];

function getAvatarColor(id: string): string {
  const index = id.charCodeAt(id.length - 1) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index] ?? "from-indigo-500 to-violet-600";
}

function formatDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = parts[0] ?? "";
  const month = parts[1] ?? "";
  const day = parts[2] ?? "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthIndex = parseInt(month, 10) - 1;
  const monthName = months[monthIndex] ?? month;
  return `${monthName} ${parseInt(day, 10)}, ${year}`;
}

type SortField = "name" | "plan" | "status" | "joined" | "mrr";
type SortDir = "asc" | "desc";

// ─── Custom Tooltip ──────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  const val = payload[0]?.value ?? 0;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl px-4 py-3 shadow-xl">
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      <p className="text-sm font-semibold text-white">{val.toLocaleString()} users</p>
    </div>
  );
}

// ─── Page Component ──────────────────────────────────────────────────────────

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | UserStatus>("all");
  const [planFilter, setPlanFilter] = useState<"all" | UserPlan>("all");
  const [sortField, setSortField] = useState<SortField>("joined");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const filteredUsers = useMemo(() => {
    let rows = [...MOCK_USERS];

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      rows = rows.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.location.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "all") {
      rows = rows.filter((u) => u.status === statusFilter);
    }

    if (planFilter !== "all") {
      rows = rows.filter((u) => u.plan === planFilter);
    }

    rows.sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "plan") cmp = a.plan.localeCompare(b.plan);
      else if (sortField === "status") cmp = a.status.localeCompare(b.status);
      else if (sortField === "joined") cmp = a.joined.localeCompare(b.joined);
      else if (sortField === "mrr") cmp = a.mrr - b.mrr;
      return sortDir === "asc" ? cmp : -cmp;
    });

    return rows;
  }, [search, statusFilter, planFilter, sortField, sortDir]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3.5 h-3.5 text-slate-600" />;
    return sortDir === "asc"
      ? <ChevronUp className="w-3.5 h-3.5 text-indigo-400" />
      : <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />;
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Page Header ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Users className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              User Management
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Users
          </h1>
          <p className="text-slate-400 text-base max-w-xl">
            Monitor user growth, track subscription plans, and manage your customer base in one place.
          </p>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10"
        >
          {kpiCards.map((card) => {
            const Icon = card.icon;
            const isPositive = card.change >= 0;
            return (
              <motion.div
                key={card.label}
                variants={scaleIn}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`relative bg-slate-900/70 border border-slate-800/60 rounded-2xl p-6 overflow-hidden shadow-xl ${card.glow}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-5 pointer-events-none rounded-2xl" />
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                      isPositive
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {isPositive ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    )}
                    {Math.abs(card.change)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{card.value}</p>
                <p className="text-sm text-slate-400">{card.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── User Growth Chart ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-slate-900/70 border border-slate-800/60 rounded-2xl p-6 mb-10 shadow-xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">User Growth</h2>
              <p className="text-sm text-slate-400 mt-0.5">Cumulative registered users over the past 12 months</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              +373% YoY
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={BRAND_COLORS.primary} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={BRAND_COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke={BRAND_COLORS.primary}
                  strokeWidth={2.5}
                  fill="url(#userGradient)"
                  dot={false}
                  activeDot={{ r: 5, fill: BRAND_COLORS.primary, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── Filters & Search ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="bg-slate-900/70 border border-slate-800/60 rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="p-5 border-b border-slate-800/60">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by name, email, or location…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                />
              </div>

              {/* Status Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as "all" | UserStatus)}
                  className="appearance-none bg-slate-800/60 border border-slate-700/50 rounded-xl pl-9 pr-8 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all cursor-pointer"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="trial">Trial</option>
                  <option value="churned">Churned</option>
                </select>
              </div>

              {/* Plan Filter */}
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <select
                  value={planFilter}
                  onChange={(e) => setPlanFilter(e.target.value as "all" | UserPlan)}
                  className="appearance-none bg-slate-800/60 border border-slate-700/50 rounded-xl pl-9 pr-8 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all cursor-pointer"
                >
                  <option value="all">All Plans</option>
                  <option value="Starter">Starter</option>
                  <option value="Pro">Pro</option>
                  <option value="Business">Business</option>
                  <option value="Enterprise">Enterprise</option>
                </select>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-3">
              Showing <span className="text-slate-300 font-medium">{filteredUsers.length}</span> of{" "}
              <span className="text-slate-300 font-medium">{MOCK_USERS.length}</span> users
            </p>
          </div>

          {/* ── Table ── */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800/60">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <button
                      onClick={() => handleSort("name")}
                      className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
                    >
                      User <SortIcon field="name" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <button
                      onClick={() => handleSort("plan")}
                      className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
                    >
                      Plan <SortIcon field="plan" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <button
                      onClick={() => handleSort("status")}
                      className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
                    >
                      Status <SortIcon field="status" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <button
                      onClick={() => handleSort("joined")}
                      className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
                    >
                      Joined <SortIcon field="joined" />
                    </button>
                  </th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <button
                      onClick={() => handleSort("mrr")}
                      className="flex items-center gap-1.5 hover:text-slate-300 transition-colors ml-auto"
                    >
                      MRR <SortIcon field="mrr" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-16 text-slate-500">
                      <Users className="w-8 h-8 mx-auto mb-3 opacity-30" />
                      <p className="text-sm">No users match your filters.</p>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, i) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.3, ease: "easeOut" }}
                      whileHover={{ backgroundColor: "rgba(99,102,241,0.04)" }}
                      className="border-b border-slate-800/40 last:border-0 cursor-pointer group transition-colors"
                    >
                      {/* User Cell */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${getAvatarColor(user.id)} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md`}
                          >
                            {user.avatar}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-slate-100 group-hover:text-indigo-300 transition-colors truncate">
                              {user.name}
                            </p>
                            <div className="flex items-center gap-1 mt-0.5">
                              <Mail className="w-3 h-3 text-slate-600 flex-shrink-0" />
                              <p className="text-xs text-slate-500 truncate">{user.email}</p>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Plan Cell */}
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${PLAN_STYLES[user.plan]}`}
                        >
                          {user.plan}
                        </span>
                      </td>

                      {/* Status Cell */}
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[user.status]}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === "active"
                                ? "bg-emerald-400"
                                : user.status === "trial"
                                ? "bg-amber-400"
                                : user.status === "inactive"
                                ? "bg-slate-400"
                                : "bg-rose-400"
                            }`}
                          />
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>

                      {/* Joined Cell */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                          <span className="text-xs">{formatDate(user.joined)}</span>
                        </div>
                      </td>

                      {/* MRR Cell */}
                      <td className="px-5 py-4 text-right">
                        {user.mrr > 0 ? (
                          <span className="text-sm font-semibold text-white">
                            ${user.mrr.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-600 font-medium">—</span>
                        )}
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-5 py-4 border-t border-slate-800/60 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Total MRR from filtered users:{" "}
              <span className="text-indigo-300 font-semibold">
                ${filteredUsers.reduce((sum, u) => sum + u.mrr, 0).toLocaleString()}
              </span>
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Active
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block ml-2" /> Trial
              <span className="w-2 h-2 rounded-full bg-slate-400 inline-block ml-2" /> Inactive
              <span className="w-2 h-2 rounded-full bg-rose-400 inline-block ml-2" /> Churned
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}