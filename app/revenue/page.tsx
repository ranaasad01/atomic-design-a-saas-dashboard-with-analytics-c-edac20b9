"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users, BarChart2, ArrowUpRight, ArrowDownRight, ChevronLeft, ChevronRight, Search, Filter } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { BRAND_COLORS, type KpiCard, type Transaction } from "@/lib/data";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const kpiCards: KpiCard[] = [
  { label: "Gross Revenue", value: "284,520", change: 18.4, prefix: "$" },
  { label: "Net Revenue", value: "241,842", change: 14.2, prefix: "$" },
  { label: "Annual Recurring Revenue", value: "3.41M", change: 22.7, prefix: "$" },
  { label: "Avg Revenue per User", value: "148.30", change: -3.1, prefix: "$" },
];

const monthlyRevenueData = [
  { name: "Jan", current: 18200, previous: 13400 },
  { name: "Feb", current: 21500, previous: 15800 },
  { name: "Mar", current: 19800, previous: 17200 },
  { name: "Apr", current: 24300, previous: 18900 },
  { name: "May", current: 22700, previous: 20100 },
  { name: "Jun", current: 27600, previous: 21400 },
  { name: "Jul", current: 25900, previous: 22800 },
  { name: "Aug", current: 30100, previous: 24300 },
  { name: "Sep", current: 28400, previous: 25700 },
  { name: "Oct", current: 33200, previous: 27100 },
  { name: "Nov", current: 31800, previous: 28600 },
  { name: "Dec", current: 36500, previous: 30200 },
];

const revenueByPlanData = [
  { name: "Enterprise", value: 142600 },
  { name: "Pro", value: 89400 },
  { name: "Starter", value: 34200 },
  { name: "Free Trial", value: 18320 },
];

const transactions: Transaction[] = [
  { id: "TXN-001", customer: "Acme Corp", email: "billing@acme.com", amount: 2400, status: "paid", date: "2024-12-01", plan: "Enterprise" },
  { id: "TXN-002", customer: "Bright Labs", email: "finance@brightlabs.io", amount: 149, status: "paid", date: "2024-12-02", plan: "Pro" },
  { id: "TXN-003", customer: "Nova Systems", email: "accounts@novasys.com", amount: 2400, status: "pending", date: "2024-12-03", plan: "Enterprise" },
  { id: "TXN-004", customer: "Orbit Digital", email: "pay@orbitdigital.co", amount: 49, status: "paid", date: "2024-12-04", plan: "Starter" },
  { id: "TXN-005", customer: "Zenith Cloud", email: "billing@zenithcloud.net", amount: 149, status: "failed", date: "2024-12-05", plan: "Pro" },
  { id: "TXN-006", customer: "Apex Ventures", email: "ops@apexventures.com", amount: 2400, status: "paid", date: "2024-12-06", plan: "Enterprise" },
  { id: "TXN-007", customer: "Flux Media", email: "accounts@fluxmedia.io", amount: 49, status: "paid", date: "2024-12-07", plan: "Starter" },
  { id: "TXN-008", customer: "Crest Analytics", email: "billing@crestanalytics.com", amount: 149, status: "pending", date: "2024-12-08", plan: "Pro" },
  { id: "TXN-009", customer: "Dune Software", email: "finance@dunesoftware.dev", amount: 2400, status: "paid", date: "2024-12-09", plan: "Enterprise" },
  { id: "TXN-010", customer: "Spark Innovations", email: "pay@sparkinno.com", amount: 149, status: "paid", date: "2024-12-10", plan: "Pro" },
  { id: "TXN-011", customer: "Tide Technologies", email: "billing@tidetec.io", amount: 49, status: "failed", date: "2024-12-11", plan: "Starter" },
  { id: "TXN-012", customer: "Vortex AI", email: "accounts@vortexai.com", amount: 2400, status: "paid", date: "2024-12-12", plan: "Enterprise" },
  { id: "TXN-013", customer: "Lunar Dynamics", email: "finance@lunardyn.co", amount: 149, status: "paid", date: "2024-12-13", plan: "Pro" },
  { id: "TXN-014", customer: "Prism Data", email: "billing@prismdata.net", amount: 49, status: "pending", date: "2024-12-14", plan: "Starter" },
  { id: "TXN-015", customer: "Echo Systems", email: "ops@echosystems.io", amount: 2400, status: "paid", date: "2024-12-15", plan: "Enterprise" },
];

const ROWS_PER_PAGE = 8;

const PIE_COLORS = [
  BRAND_COLORS.primary,
  BRAND_COLORS.secondary,
  "#06b6d4",
  "#10b981",
];

// ─── Custom Tooltip ──────────────────────────────────────────────────────────

function CustomBarTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-2xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-400">{entry.name}:</span>
          <span className="text-white font-medium">${(entry.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

function CustomPieTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  if (!item) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-2xl">
      <p className="text-xs font-semibold text-slate-300">{item.name}</p>
      <p className="text-white font-medium text-sm">${(item.value ?? 0).toLocaleString()}</p>
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: "paid" | "pending" | "failed" }) {
  const styles = {
    paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    failed: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${status === "paid" ? "bg-emerald-400" : status === "pending" ? "bg-amber-400" : "bg-red-400"}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// ─── KPI Card Component ───────────────────────────────────────────────────────

function KpiCardItem({ card }: { card: KpiCard }) {
  const isPositive = card.change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="relative bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 overflow-hidden group cursor-default"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-indigo-400" />
          </div>
          <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(card.change).toFixed(1)}%
          </span>
        </div>
        <p className="text-2xl font-bold text-white tracking-tight">
          {card.prefix ?? ""}{card.value}{card.suffix ?? ""}
        </p>
        <p className="text-sm text-slate-400 mt-1">{card.label}</p>
        <p className="text-xs text-slate-500 mt-2">vs. last month</p>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function RevenuePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "paid" | "pending" | "failed">("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTransactions = (transactions ?? []).filter((tx) => {
    const matchesSearch =
      searchQuery === "" ||
      (tx.customer ?? "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tx.email ?? "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tx.plan ?? "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || tx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / ROWS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = filteredTransactions.slice(
    (safePage - 1) * ROWS_PER_PAGE,
    safePage * ROWS_PER_PAGE
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(e.target.value as "all" | "paid" | "pending" | "failed");
    setCurrentPage(1);
  };

  const totalRevenue = (transactions ?? []).reduce((sum, tx) => sum + (tx.amount ?? 0), 0);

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
              <BarChart2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Revenue</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Revenue Overview
          </h1>
          <p className="text-slate-400 mt-2 text-base max-w-xl">
            Track gross and net revenue, annual recurring revenue, and per-user metrics across all plans.
          </p>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
        >
          {(kpiCards ?? []).map((card) => (
            <KpiCardItem key={card.label} card={card} />
          ))}
        </motion.div>

        {/* ── Charts Row ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10"
        >
          {/* Monthly Revenue Bar Chart */}
          <motion.div
            variants={fadeInUp}
            className="lg:col-span-2 bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">Monthly Revenue</h2>
                <p className="text-xs text-slate-400 mt-0.5">Current year vs. previous year</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BRAND_COLORS.primary }} />
                  2024
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: BRAND_COLORS.secondary }} />
                  2023
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyRevenueData} barCategoryGap="30%" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "rgba(99,102,241,0.06)" }} />
                <Bar dataKey="current" name="2024" fill={BRAND_COLORS.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="previous" name="2023" fill={BRAND_COLORS.secondary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Revenue by Plan Donut */}
          <motion.div
            variants={fadeInUp}
            className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 flex flex-col"
          >
            <div className="mb-4">
              <h2 className="text-base font-semibold text-white">Revenue by Plan</h2>
              <p className="text-xs text-slate-400 mt-0.5">Distribution across tiers</p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={revenueByPlanData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {revenueByPlanData.map((entry, index) => (
                      <Cell
                        key={`cell-${entry.name}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="space-y-2 mt-2">
              {revenueByPlanData.map((entry, index) => {
                const pct = totalRevenue > 0 ? ((entry.value / totalRevenue) * 100).toFixed(1) : "0.0";
                return (
                  <div key={entry.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                      />
                      <span className="text-slate-400">{entry.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">${(entry.value ?? 0).toLocaleString()}</span>
                      <span className="text-slate-500 w-10 text-right">{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Transactions Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-slate-900/60 border border-slate-800/60 rounded-2xl overflow-hidden"
        >
          {/* Table Header */}
          <div className="px-6 py-5 border-b border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-white">Transactions</h2>
              <p className="text-xs text-slate-400 mt-0.5">{filteredTransactions.length} records found</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search transactions…"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="pl-9 pr-4 py-2 bg-slate-800/60 border border-slate-700/50 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 w-52 transition-all"
                />
              </div>
              {/* Status Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={handleStatusChange}
                  className="pl-9 pr-8 py-2 bg-slate-800/60 border border-slate-700/50 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 appearance-none cursor-pointer transition-all"
                >
                  <option value="all">All Status</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800/60">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Customer</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hidden md:table-cell">Plan</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Amount</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 text-sm">
                      No transactions match your filters.
                    </td>
                  </tr>
                ) : (
                  paginatedRows.map((tx, idx) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.3 }}
                      className="border-b border-slate-800/40 hover:bg-slate-800/30 transition-colors duration-150 group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-indigo-300">
                              {(tx.customer ?? "?").charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-200 group-hover:text-white transition-colors">{tx.customer}</p>
                            <p className="text-xs text-slate-500">{tx.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 border border-slate-700/60 text-slate-300">
                          {tx.plan}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-white">
                          ${(tx.amount ?? 0).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={tx.status} />
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell text-slate-400 text-xs">
                        {tx.date}
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-slate-800/60 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing {paginatedRows.length === 0 ? 0 : (safePage - 1) * ROWS_PER_PAGE + 1}–{Math.min(safePage * ROWS_PER_PAGE, filteredTransactions.length)} of {filteredTransactions.length}
            </p>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-700/60 text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${
                    page === safePage
                      ? "bg-indigo-600 text-white border border-indigo-500 shadow-lg shadow-indigo-500/20"
                      : "border border-slate-700/60 text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800"
                  }`}
                >
                  {page}
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-700/60 text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── Summary Footer Strip ── */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { label: "Total Paid", value: transactions.filter((t) => t.status === "paid").reduce((s, t) => s + (t.amount ?? 0), 0), color: "text-emerald-400" },
            { label: "Total Pending", value: transactions.filter((t) => t.status === "pending").reduce((s, t) => s + (t.amount ?? 0), 0), color: "text-amber-400" },
            { label: "Total Failed", value: transactions.filter((t) => t.status === "failed").reduce((s, t) => s + (t.amount ?? 0), 0), color: "text-red-400" },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -2 }}
              className="bg-slate-900/40 border border-slate-800/50 rounded-xl px-5 py-4 flex items-center justify-between"
            >
              <span className="text-sm text-slate-400">{item.label}</span>
              <span className={`text-base font-bold ${item.color}`}>
                ${(item.value ?? 0).toLocaleString()}
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </main>
  );
}