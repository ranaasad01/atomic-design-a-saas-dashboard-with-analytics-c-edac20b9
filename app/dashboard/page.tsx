"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal, CheckCircle, Clock, AlertCircle, Filter, Download } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { BRAND_COLORS } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { name: "Jan", revenue: 42000, mrr: 38000 },
  { name: "Feb", revenue: 47500, mrr: 41000 },
  { name: "Mar", revenue: 44200, mrr: 39500 },
  { name: "Apr", revenue: 53800, mrr: 47000 },
  { name: "May", revenue: 61200, mrr: 54000 },
  { name: "Jun", revenue: 58900, mrr: 52500 },
  { name: "Jul", revenue: 67400, mrr: 60000 },
  { name: "Aug", revenue: 72100, mrr: 64500 },
  { name: "Sep", revenue: 69800, mrr: 62000 },
  { name: "Oct", revenue: 78300, mrr: 70000 },
  { name: "Nov", revenue: 84600, mrr: 76000 },
  { name: "Dec", revenue: 91200, mrr: 82500 },
];

const signupsData = [
  { name: "Jan", signups: 320 },
  { name: "Feb", signups: 410 },
  { name: "Mar", signups: 380 },
  { name: "Apr", signups: 520 },
  { name: "May", signups: 610 },
  { name: "Jun", signups: 570 },
  { name: "Jul", signups: 690 },
  { name: "Aug", signups: 740 },
  { name: "Sep", signups: 680 },
  { name: "Oct", signups: 810 },
  { name: "Nov", signups: 870 },
  { name: "Dec", signups: 950 },
];

const trafficData = [
  { name: "Organic Search", value: 38 },
  { name: "Direct", value: 24 },
  { name: "Social Media", value: 18 },
  { name: "Referral", value: 12 },
  { name: "Email", value: 8 },
];

const transactions = [
  {
    id: "TXN-8821",
    customer: "Sophia Hartwell",
    email: "sophia@hartwell.io",
    amount: 299,
    status: "paid" as const,
    date: "Dec 18, 2024",
    plan: "Pro",
  },
  {
    id: "TXN-8820",
    customer: "Marcus Chen",
    email: "m.chen@techflow.com",
    amount: 99,
    status: "paid" as const,
    date: "Dec 18, 2024",
    plan: "Starter",
  },
  {
    id: "TXN-8819",
    customer: "Priya Nair",
    email: "priya@nairdesign.co",
    amount: 599,
    status: "pending" as const,
    date: "Dec 17, 2024",
    plan: "Enterprise",
  },
  {
    id: "TXN-8818",
    customer: "James Okafor",
    email: "james.o@growthlab.io",
    amount: 299,
    status: "paid" as const,
    date: "Dec 17, 2024",
    plan: "Pro",
  },
  {
    id: "TXN-8817",
    customer: "Elena Vasquez",
    email: "elena@vasquez.dev",
    amount: 99,
    status: "failed" as const,
    date: "Dec 16, 2024",
    plan: "Starter",
  },
  {
    id: "TXN-8816",
    customer: "Liam Thornton",
    email: "liam@thorntonco.com",
    amount: 599,
    status: "paid" as const,
    date: "Dec 16, 2024",
    plan: "Enterprise",
  },
  {
    id: "TXN-8815",
    customer: "Aisha Kamara",
    email: "aisha.k@luminary.ai",
    amount: 299,
    status: "pending" as const,
    date: "Dec 15, 2024",
    plan: "Pro",
  },
  {
    id: "TXN-8814",
    customer: "Noah Bergström",
    email: "noah@bergstrom.se",
    amount: 99,
    status: "paid" as const,
    date: "Dec 15, 2024",
    plan: "Starter",
  },
];

const kpiCards = [
  {
    label: "Total Revenue",
    value: "$91,200",
    change: 12.4,
    icon: DollarSign,
    color: "indigo",
    description: "vs last month",
  },
  {
    label: "Monthly Recurring Revenue",
    value: "$82,500",
    change: 8.7,
    icon: TrendingUp,
    color: "violet",
    description: "vs last month",
  },
  {
    label: "Active Users",
    value: "14,832",
    change: 5.2,
    icon: Users,
    color: "cyan",
    description: "vs last month",
  },
  {
    label: "Churn Rate",
    value: "2.4%",
    change: -0.6,
    icon: Activity,
    color: "emerald",
    description: "vs last month",
  },
];

const PIE_COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

const colorMap: Record<string, string> = {
  indigo: "from-indigo-500 to-indigo-600",
  violet: "from-violet-500 to-violet-600",
  cyan: "from-cyan-500 to-cyan-600",
  emerald: "from-emerald-500 to-emerald-600",
};

const glowMap: Record<string, string> = {
  indigo: "shadow-indigo-500/25",
  violet: "shadow-violet-500/25",
  cyan: "shadow-cyan-500/25",
  emerald: "shadow-emerald-500/25",
};

const bgMap: Record<string, string> = {
  indigo: "bg-indigo-500/10 border-indigo-500/20",
  violet: "bg-violet-500/10 border-violet-500/20",
  cyan: "bg-cyan-500/10 border-cyan-500/20",
  emerald: "bg-emerald-500/10 border-emerald-500/20",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: "paid" | "pending" | "failed" }) {
  const config = {
    paid: {
      label: "Paid",
      icon: CheckCircle,
      className: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    },
    pending: {
      label: "Pending",
      icon: Clock,
      className: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    },
    failed: {
      label: "Failed",
      icon: AlertCircle,
      className: "bg-red-500/10 text-red-400 border border-red-500/20",
    },
  };
  const { label, icon: Icon, className } = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${className}`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-xl shadow-black/30">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label}</p>
      {(payload ?? []).map((entry: any, i: number) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}:{" "}
          {typeof entry.value === "number"
            ? entry.name?.toLowerCase().includes("signup")
              ? entry.value.toLocaleString()
              : `$${(entry.value ?? 0).toLocaleString()}`
            : entry.value}
        </p>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-xl shadow-black/30">
      <p className="text-sm font-semibold text-white">{item?.name}</p>
      <p className="text-xs text-slate-400">{item?.value}% of traffic</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"revenue" | "signups">("revenue");
  const [txFilter, setTxFilter] = useState<"all" | "paid" | "pending" | "failed">("all");

  const filteredTransactions =
    txFilter === "all"
      ? transactions
      : (transactions ?? []).filter((tx) => tx.status === txFilter);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Page Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Dashboard Overview
              </h1>
              <p className="text-slate-400 mt-1 text-sm">
                Welcome back — here's what's happening with Pulse Analytics today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/70 border border-slate-700/50 text-slate-300 text-sm font-medium hover:bg-slate-800 hover:text-white transition-all duration-200"
              >
                <Filter className="w-4 h-4" />
                Filter
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8"
        >
          {kpiCards.map((card) => {
            const Icon = card.icon;
            const isPositive = card.change >= 0;
            const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight;
            const trendColor = card.label === "Churn Rate"
              ? isPositive ? "text-red-400" : "text-emerald-400"
              : isPositive ? "text-emerald-400" : "text-red-400";

            return (
              <motion.div
                key={card.label}
                variants={scaleIn}
                whileHover={{ y: -4, scale: 1.01 }}
                className="relative bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 overflow-hidden group cursor-default"
              >
                {/* Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${colorMap[card.color]} opacity-[0.03] rounded-2xl`} />

                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${bgMap[card.color]}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className={`flex items-center gap-0.5 text-xs font-semibold ${trendColor}`}>
                    <TrendIcon className="w-3.5 h-3.5" />
                    {Math.abs(card.change)}%
                  </span>
                </div>

                <p className="text-2xl font-bold text-white tracking-tight mb-1">
                  {card.value}
                </p>
                <p className="text-sm text-slate-400 font-medium">{card.label}</p>
                <p className="text-xs text-slate-600 mt-0.5">{card.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

          {/* Revenue / Signups Chart */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="xl:col-span-2 bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {activeTab === "revenue" ? "Revenue & MRR" : "User Signups"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeTab === "revenue" ? "Monthly revenue vs MRR — 2024" : "New user signups per month — 2024"}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-slate-800/60 rounded-lg p-1">
                {(["revenue", "signups"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 capitalize ${
                      activeTab === tab
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab === "revenue" ? "Revenue" : "Signups"}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              {activeTab === "revenue" ? (
                <LineChart data={revenueData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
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
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", color: "#94a3b8", paddingTop: "12px" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, fill: "#6366f1", strokeWidth: 0 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="mrr"
                    name="MRR"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    dot={false}
                    strokeDasharray="5 3"
                    activeDot={{ r: 5, fill: "#8b5cf6", strokeWidth: 0 }}
                  />
                </LineChart>
              ) : (
                <BarChart data={signupsData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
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
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="signups"
                    name="Signups"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </motion.div>

          {/* Traffic Source Donut */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6"
          >
            <div className="mb-6">
              <h2 className="text-base font-semibold text-white">Traffic Sources</h2>
              <p className="text-xs text-slate-500 mt-0.5">Breakdown by acquisition channel</p>
            </div>

            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {trafficData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            <div className="mt-4 space-y-2.5">
              {trafficData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                    />
                    <span className="text-xs text-slate-400">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-300">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Transactions Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-slate-900/60 border border-slate-800/60 rounded-2xl overflow-hidden"
        >
          {/* Table Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/60 flex-wrap gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Recent Transactions</h2>
              <p className="text-xs text-slate-500 mt-0.5">Latest billing activity across all plans</p>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/60 rounded-lg p-1">
              {(["all", "paid", "pending", "failed"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setTxFilter(f)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 capitalize ${
                    txFilter === f
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800/40">
                  {["Transaction", "Customer", "Plan", "Amount", "Status", "Date", ""].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(filteredTransactions ?? []).map((tx, i) => (
                  <motion.tr
                    key={tx.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3, ease: "easeOut" }}
                    className="border-b border-slate-800/30 hover:bg-slate-800/30 transition-colors duration-150 group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs font-mono text-slate-500 bg-slate-800/60 px-2 py-1 rounded-md">
                        {tx.id}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-white">{tx.customer}</p>
                        <p className="text-xs text-slate-500">{tx.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs font-medium text-slate-300 bg-slate-800/60 border border-slate-700/40 px-2.5 py-1 rounded-full">
                        {tx.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-white">
                        ${(tx.amount ?? 0).toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-400">{tx.date}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-300 hover:bg-slate-700/60 transition-all duration-150 opacity-0 group-hover:opacity-100"
                        aria-label="More options"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-slate-500 text-sm">No transactions match this filter.</p>
              </div>
            )}
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 border-t border-slate-800/40 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing {filteredTransactions.length} of {transactions.length} transactions
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
            >
              View all transactions →
            </motion.button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}