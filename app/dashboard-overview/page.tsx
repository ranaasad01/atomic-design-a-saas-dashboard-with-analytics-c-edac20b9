"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, ShoppingCart, ArrowUpRight, ArrowDownRight, Eye, MoreHorizontal, CheckCircle, Clock, XCircle, Zap, Globe, Star } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { BRAND_COLORS } from "@/lib/data";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const revenueData = [
  { name: "Jan", revenue: 42000, expenses: 28000, profit: 14000 },
  { name: "Feb", revenue: 51000, expenses: 31000, profit: 20000 },
  { name: "Mar", revenue: 47000, expenses: 29000, profit: 18000 },
  { name: "Apr", revenue: 63000, expenses: 34000, profit: 29000 },
  { name: "May", revenue: 58000, expenses: 32000, profit: 26000 },
  { name: "Jun", revenue: 72000, expenses: 38000, profit: 34000 },
  { name: "Jul", revenue: 68000, expenses: 36000, profit: 32000 },
  { name: "Aug", revenue: 81000, expenses: 41000, profit: 40000 },
  { name: "Sep", revenue: 76000, expenses: 39000, profit: 37000 },
  { name: "Oct", revenue: 89000, expenses: 44000, profit: 45000 },
  { name: "Nov", revenue: 94000, expenses: 47000, profit: 47000 },
  { name: "Dec", revenue: 108000, expenses: 52000, profit: 56000 },
];

const userGrowthData = [
  { name: "Jan", active: 1200, new: 340, churned: 80 },
  { name: "Feb", active: 1450, new: 410, churned: 95 },
  { name: "Mar", active: 1680, new: 380, churned: 110 },
  { name: "Apr", active: 1920, new: 520, churned: 88 },
  { name: "May", active: 2150, new: 490, churned: 102 },
  { name: "Jun", active: 2480, new: 610, churned: 120 },
  { name: "Jul", active: 2720, new: 570, churned: 98 },
  { name: "Aug", active: 3010, new: 680, churned: 135 },
  { name: "Sep", active: 3290, new: 640, churned: 118 },
  { name: "Oct", active: 3580, new: 720, churned: 142 },
  { name: "Nov", active: 3890, new: 780, churned: 155 },
  { name: "Dec", active: 4240, new: 860, churned: 168 },
];

const trafficSourceData = [
  { name: "Organic Search", value: 38 },
  { name: "Direct", value: 24 },
  { name: "Social Media", value: 18 },
  { name: "Referral", value: 12 },
  { name: "Email", value: 8 },
];

const recentTransactions = [
  { id: "TXN-001", customer: "Acme Corp", email: "billing@acme.com", amount: 2400, status: "paid", date: "Dec 18, 2024", plan: "Enterprise" },
  { id: "TXN-002", customer: "Bright Labs", email: "admin@brightlabs.io", amount: 890, status: "paid", date: "Dec 17, 2024", plan: "Pro" },
  { id: "TXN-003", customer: "Nova Systems", email: "finance@novasys.com", amount: 1650, status: "pending", date: "Dec 17, 2024", plan: "Business" },
  { id: "TXN-004", customer: "Pixel Studio", email: "hello@pixelstudio.co", amount: 290, status: "paid", date: "Dec 16, 2024", plan: "Starter" },
  { id: "TXN-005", customer: "Quantum AI", email: "ops@quantumai.dev", amount: 4800, status: "paid", date: "Dec 16, 2024", plan: "Enterprise" },
  { id: "TXN-006", customer: "Drift Media", email: "accounts@driftmedia.com", amount: 890, status: "failed", date: "Dec 15, 2024", plan: "Pro" },
  { id: "TXN-007", customer: "Skyline Tech", email: "pay@skylinetech.io", amount: 1650, status: "paid", date: "Dec 15, 2024", plan: "Business" },
];

const topPages = [
  { page: "/dashboard", views: 48320, bounce: "24%", duration: "4m 12s" },
  { page: "/analytics", views: 31540, bounce: "31%", duration: "3m 48s" },
  { page: "/revenue", views: 24810, bounce: "28%", duration: "5m 02s" },
  { page: "/users", views: 19230, bounce: "35%", duration: "2m 55s" },
  { page: "/settings", views: 12480, bounce: "42%", duration: "1m 38s" },
];

const kpiCards = [
  {
    label: "Total Revenue",
    value: "$849,200",
    change: 18.4,
    icon: DollarSign,
    color: "from-indigo-500 to-violet-600",
    shadow: "shadow-indigo-500/20",
    bg: "bg-indigo-500/10",
    text: "text-indigo-400",
  },
  {
    label: "Active Users",
    value: "4,240",
    change: 12.7,
    icon: Users,
    color: "from-violet-500 to-purple-600",
    shadow: "shadow-violet-500/20",
    bg: "bg-violet-500/10",
    text: "text-violet-400",
  },
  {
    label: "Conversion Rate",
    value: "3.86%",
    change: -0.4,
    icon: Activity,
    color: "from-cyan-500 to-blue-600",
    shadow: "shadow-cyan-500/20",
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
  },
  {
    label: "Avg. Order Value",
    value: "$1,482",
    change: 6.2,
    icon: ShoppingCart,
    color: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/20",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
  },
];

const statusConfig: Record<string, { label: string; icon: typeof CheckCircle; cls: string }> = {
  paid: { label: "Paid", icon: CheckCircle, cls: "text-emerald-400 bg-emerald-400/10" },
  pending: { label: "Pending", icon: Clock, cls: "text-amber-400 bg-amber-400/10" },
  failed: { label: "Failed", icon: XCircle, cls: "text-red-400 bg-red-400/10" },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function KpiCardItem({
  label,
  value,
  change,
  icon: Icon,
  color,
  shadow,
  bg,
  text,
}: (typeof kpiCards)[0]) {
  const isPositive = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800/60 p-6 shadow-xl ${shadow} cursor-default`}
    >
      {/* Glow blob */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${color} opacity-10 blur-2xl`} />
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${text}`} />
        </div>
        <span
          className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            isPositive ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10"
          }`}
        >
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-2xl font-bold text-white tracking-tight mb-1">{value}</p>
      <p className="text-sm text-slate-400">{label}</p>
    </motion.div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
  );
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-2xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-semibold">
            {typeof entry.value === "number" && entry.name.toLowerCase().includes("revenue") ||
            entry.name.toLowerCase().includes("profit") ||
            entry.name.toLowerCase().includes("expenses")
              ? `$${(entry.value ?? 0).toLocaleString()}`
              : (entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardOverviewPage() {
  const [activeRange, setActiveRange] = useState<"6m" | "12m">("12m");
  const [activeChart, setActiveChart] = useState<"revenue" | "users">("revenue");

  const chartData = activeChart === "revenue" ? revenueData : userGrowthData;
  const displayData =
    activeRange === "6m" ? chartData.slice(6) : chartData;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Page Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">
                Dashboard Overview
              </h1>
              <p className="text-slate-400 mt-1 text-sm">
                Welcome back — here's what's happening with Pulse Analytics today.
              </p>
            </div>
            <motion.div variants={fadeIn} className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live data
              </span>
              <span className="text-xs text-slate-500 bg-slate-800/60 border border-slate-700/40 px-3 py-1.5 rounded-full">
                Dec 18, 2024
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
        >
          {kpiCards.map((card) => (
            <KpiCardItem key={card.label} {...card} />
          ))}
        </motion.div>

        {/* ── Main Chart + Traffic Sources ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

          {/* Area / Bar Chart */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-2 bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-semibold text-white">Performance Trends</h2>
                <p className="text-xs text-slate-400 mt-0.5">Revenue, expenses & profit over time</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Chart type toggle */}
                <div className="flex items-center bg-slate-800/60 rounded-lg p-1 gap-1">
                  {(["revenue", "users"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setActiveChart(type)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 capitalize ${
                        activeChart === type
                          ? "bg-indigo-600 text-white shadow"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {type === "revenue" ? "Revenue" : "Users"}
                    </button>
                  ))}
                </div>
                {/* Range toggle */}
                <div className="flex items-center bg-slate-800/60 rounded-lg p-1 gap-1">
                  {(["6m", "12m"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setActiveRange(r)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                        activeRange === r
                          ? "bg-indigo-600 text-white shadow"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              {activeChart === "revenue" ? (
                <AreaChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "11px", color: "#94a3b8", paddingTop: "12px" }} />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#gradRevenue)" dot={false} activeDot={{ r: 4, fill: "#6366f1" }} />
                  <Area type="monotone" dataKey="expenses" stroke="#f59e0b" strokeWidth={2} fill="url(#gradExpenses)" dot={false} activeDot={{ r: 4, fill: "#f59e0b" }} />
                  <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#gradProfit)" dot={false} activeDot={{ r: 4, fill: "#10b981" }} />
                </AreaChart>
              ) : (
                <BarChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "11px", color: "#94a3b8", paddingTop: "12px" }} />
                  <Bar dataKey="active" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={32} />
                  <Bar dataKey="new" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={32} />
                  <Bar dataKey="churned" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={32} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart — Traffic Sources */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 shadow-xl"
          >
            <SectionHeader title="Traffic Sources" subtitle="Where your visitors come from" />
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={trafficSourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {trafficSourceData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={BRAND_COLORS.chartColors[index % BRAND_COLORS.chartColors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "1px solid #334155", borderRadius: "12px", fontSize: "12px" }}
                  itemStyle={{ color: "#e2e8f0" }}
                  formatter={(value: number) => [`${value}%`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2.5">
              {trafficSourceData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: BRAND_COLORS.chartColors[i % BRAND_COLORS.chartColors.length] }}
                    />
                    <span className="text-xs text-slate-400">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Transactions + Top Pages ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

          {/* Recent Transactions */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-2 bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-white">Recent Transactions</h2>
                <p className="text-xs text-slate-400 mt-0.5">Latest billing activity across all plans</p>
              </div>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                View all →
              </button>
            </div>
            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm min-w-[540px]">
                <thead>
                  <tr className="text-left">
                    <th className="text-xs font-medium text-slate-500 pb-3 px-2">Customer</th>
                    <th className="text-xs font-medium text-slate-500 pb-3 px-2">Plan</th>
                    <th className="text-xs font-medium text-slate-500 pb-3 px-2">Amount</th>
                    <th className="text-xs font-medium text-slate-500 pb-3 px-2">Status</th>
                    <th className="text-xs font-medium text-slate-500 pb-3 px-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(recentTransactions ?? []).map((tx, i) => {
                    const st = statusConfig[tx.status] ?? statusConfig["pending"];
                    const StatusIcon = st.icon;
                    return (
                      <motion.tr
                        key={tx.id}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.35 }}
                        className="border-t border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="py-3 px-2">
                          <div>
                            <p className="text-white font-medium text-xs">{tx.customer}</p>
                            <p className="text-slate-500 text-xs">{tx.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-xs text-slate-300 bg-slate-800 px-2 py-0.5 rounded-md">
                            {tx.plan}
                          </span>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-white font-semibold text-xs">
                            ${(tx.amount ?? 0).toLocaleString()}
                          </span>
                        </td>
                        <td className="py-3 px-2">
                          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${st.cls}`}>
                            <StatusIcon className="w-3 h-3" />
                            {st.label}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-slate-400 text-xs">{tx.date}</td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Top Pages */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 shadow-xl"
          >
            <SectionHeader title="Top Pages" subtitle="Most visited routes this month" />
            <div className="space-y-4">
              {(topPages ?? []).map((page, i) => (
                <motion.div
                  key={page.page}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono text-indigo-300 group-hover:text-indigo-200 transition-colors">
                      {page.page}
                    </span>
                    <span className="text-xs text-white font-semibold">
                      {(page.views ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-slate-800/60 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.round((page.views / 48320) * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                    />
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-500">Bounce: {page.bounce}</span>
                    <span className="text-xs text-slate-500">Avg: {page.duration}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Quick Stats Row ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {[
            {
              icon: Zap,
              label: "Uptime",
              value: "99.98%",
              sub: "Last 90 days",
              color: "text-emerald-400",
              bg: "bg-emerald-400/10",
            },
            {
              icon: Globe,
              label: "Regions Active",
              value: "14",
              sub: "Across 6 continents",
              color: "text-cyan-400",
              bg: "bg-cyan-400/10",
            },
            {
              icon: Star,
              label: "NPS Score",
              value: "72",
              sub: "Based on 1,240 responses",
              color: "text-amber-400",
              bg: "bg-amber-400/10",
            },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              whileHover={{ y: -3 }}
              className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-5 flex items-center gap-4 shadow-lg"
            >
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-slate-300 font-medium">{stat.label}</p>
                <p className="text-xs text-slate-500">{stat.sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </main>
  );
}