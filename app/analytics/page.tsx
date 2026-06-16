"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Users, Clock, MousePointerClick, TrendingUp, Calendar, ChevronDown } from 'lucide-react';
import { BRAND_COLORS } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const dailyData = [
  { name: "Jun 1", activeUsers: 1240, newUsers: 320, returningUsers: 920, pageViews: 4800, clicks: 2100, formSubmits: 340, avgSession: 3.2 },
  { name: "Jun 2", activeUsers: 1380, newUsers: 410, returningUsers: 970, pageViews: 5200, clicks: 2400, formSubmits: 390, avgSession: 3.5 },
  { name: "Jun 3", activeUsers: 1190, newUsers: 280, returningUsers: 910, pageViews: 4500, clicks: 1980, formSubmits: 310, avgSession: 2.9 },
  { name: "Jun 4", activeUsers: 1560, newUsers: 490, returningUsers: 1070, pageViews: 6100, clicks: 2750, formSubmits: 450, avgSession: 4.1 },
  { name: "Jun 5", activeUsers: 1720, newUsers: 530, returningUsers: 1190, pageViews: 6800, clicks: 3100, formSubmits: 510, avgSession: 4.4 },
  { name: "Jun 6", activeUsers: 1450, newUsers: 370, returningUsers: 1080, pageViews: 5600, clicks: 2500, formSubmits: 420, avgSession: 3.8 },
  { name: "Jun 7", activeUsers: 1310, newUsers: 300, returningUsers: 1010, pageViews: 5100, clicks: 2200, formSubmits: 370, avgSession: 3.3 },
  { name: "Jun 8", activeUsers: 1640, newUsers: 510, returningUsers: 1130, pageViews: 6400, clicks: 2900, formSubmits: 480, avgSession: 4.2 },
  { name: "Jun 9", activeUsers: 1890, newUsers: 620, returningUsers: 1270, pageViews: 7300, clicks: 3400, formSubmits: 560, avgSession: 4.8 },
  { name: "Jun 10", activeUsers: 2010, newUsers: 680, returningUsers: 1330, pageViews: 7800, clicks: 3600, formSubmits: 590, avgSession: 5.1 },
  { name: "Jun 11", activeUsers: 1780, newUsers: 540, returningUsers: 1240, pageViews: 6900, clicks: 3100, formSubmits: 510, avgSession: 4.5 },
  { name: "Jun 12", activeUsers: 1920, newUsers: 600, returningUsers: 1320, pageViews: 7400, clicks: 3300, formSubmits: 540, avgSession: 4.9 },
  { name: "Jun 13", activeUsers: 2150, newUsers: 720, returningUsers: 1430, pageViews: 8200, clicks: 3800, formSubmits: 620, avgSession: 5.4 },
  { name: "Jun 14", activeUsers: 2340, newUsers: 810, returningUsers: 1530, pageViews: 9000, clicks: 4100, formSubmits: 680, avgSession: 5.8 },
];

const weeklyData = [
  { name: "Week 1", activeUsers: 8420, newUsers: 2100, returningUsers: 6320, pageViews: 32400, clicks: 14800, formSubmits: 2340, avgSession: 3.6 },
  { name: "Week 2", activeUsers: 9870, newUsers: 2650, returningUsers: 7220, pageViews: 38100, clicks: 17200, formSubmits: 2890, avgSession: 4.1 },
  { name: "Week 3", activeUsers: 11200, newUsers: 3100, returningUsers: 8100, pageViews: 43500, clicks: 19800, formSubmits: 3310, avgSession: 4.5 },
  { name: "Week 4", activeUsers: 13450, newUsers: 3800, returningUsers: 9650, pageViews: 52000, clicks: 23600, formSubmits: 3980, avgSession: 5.0 },
  { name: "Week 5", activeUsers: 12100, newUsers: 3300, returningUsers: 8800, pageViews: 46800, clicks: 21200, formSubmits: 3560, avgSession: 4.7 },
  { name: "Week 6", activeUsers: 14800, newUsers: 4200, returningUsers: 10600, pageViews: 57200, clicks: 26000, formSubmits: 4380, avgSession: 5.3 },
];

const monthlyData = [
  { name: "Jan", activeUsers: 38000, newUsers: 9800, returningUsers: 28200, pageViews: 148000, clicks: 67000, formSubmits: 11200, avgSession: 3.8 },
  { name: "Feb", activeUsers: 42000, newUsers: 11200, returningUsers: 30800, pageViews: 163000, clicks: 74000, formSubmits: 12400, avgSession: 4.0 },
  { name: "Mar", activeUsers: 51000, newUsers: 14000, returningUsers: 37000, pageViews: 198000, clicks: 90000, formSubmits: 15100, avgSession: 4.3 },
  { name: "Apr", activeUsers: 47000, newUsers: 12500, returningUsers: 34500, pageViews: 182000, clicks: 83000, formSubmits: 13900, avgSession: 4.1 },
  { name: "May", activeUsers: 58000, newUsers: 16000, returningUsers: 42000, pageViews: 225000, clicks: 102000, formSubmits: 17200, avgSession: 4.6 },
  { name: "Jun", activeUsers: 64000, newUsers: 18200, returningUsers: 45800, pageViews: 248000, clicks: 113000, formSubmits: 19000, avgSession: 4.9 },
];

type Range = "daily" | "weekly" | "monthly";

const rangeMap: Record<Range, typeof dailyData> = {
  daily: dailyData,
  weekly: weeklyData,
  monthly: monthlyData,
};

// ─── Summary Metrics ─────────────────────────────────────────────────────────

const summaryMetrics = [
  {
    label: "Total Active Users",
    value: "64,218",
    change: 12.4,
    icon: Users,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/25",
  },
  {
    label: "Avg. Session Duration",
    value: "4m 52s",
    change: 8.1,
    icon: Clock,
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/25",
  },
  {
    label: "Total Click Events",
    value: "113,400",
    change: 18.7,
    icon: MousePointerClick,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/25",
  },
  {
    label: "Conversion Rate",
    value: "7.66%",
    change: -2.3,
    icon: TrendingUp,
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/25",
  },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-2xl shadow-black/40 min-w-[160px]">
      <p className="text-xs font-semibold text-slate-400 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-xs text-slate-300 capitalize">{entry.name?.replace(/([A-Z])/g, " $1")}</span>
          </div>
          <span className="text-xs font-semibold text-white">{(entry.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

// ─── DateRangePicker ──────────────────────────────────────────────────────────

interface DateRangePickerProps {
  value: Range;
  onChange: (v: Range) => void;
}

function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const options: { label: string; value: Range }[] = [
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
  ];

  return (
    <div className="flex items-center gap-1 bg-slate-800/60 border border-slate-700/50 rounded-xl p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            value === opt.value
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

// ─── Section Card ─────────────────────────────────────────────────────────────

function ChartCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <motion.div
      variants={scaleIn}
      className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-sm"
    >
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

// ─── Top Events Table ─────────────────────────────────────────────────────────

const topEvents = [
  { event: "page_view", count: 248000, share: 52, trend: 14.2 },
  { event: "button_click", count: 113400, share: 24, trend: 18.7 },
  { event: "form_submit", count: 19000, share: 4, trend: 9.3 },
  { event: "video_play", count: 42600, share: 9, trend: -3.1 },
  { event: "download", count: 28900, share: 6, trend: 22.5 },
  { event: "share", count: 23100, share: 5, trend: 6.8 },
];

// ─── Page Component ───────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>("daily");

  const data = useMemo(() => rangeMap[range] ?? dailyData, [range]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Page Header */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6"
      >
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Analytics
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Deep-dive into user behavior, engagement trends, and event breakdowns.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-sm text-slate-300 hover:text-white hover:border-slate-600 transition-all duration-200"
            >
              <Calendar className="w-4 h-4" />
              Jun 1 – Jun 14, 2024
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </motion.button>
            <DateRangePicker value={range} onChange={setRange} />
          </div>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">

        {/* Summary Metric Tiles */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {summaryMetrics.map((metric) => {
            const Icon = metric.icon;
            const isPositive = metric.change >= 0;
            return (
              <motion.div
                key={metric.label}
                variants={fadeInUp}
                whileHover={{ y: -3, scale: 1.01 }}
                className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-5 backdrop-blur-sm relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-indigo-500 to-violet-600 rounded-2xl" />
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-lg ${metric.glow}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {isPositive ? "+" : ""}{metric.change}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">{metric.value}</p>
                <p className="text-xs text-slate-500 mt-1">{metric.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Active Users Area Chart */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <ChartCard
            title="Active Users Over Time"
            subtitle="New vs. returning users across the selected period"
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradNew" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={BRAND_COLORS.primary} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={BRAND_COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradReturning" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={BRAND_COLORS.secondary} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={BRAND_COLORS.secondary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v))} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "12px", color: "#94a3b8", paddingTop: "12px" }}
                  formatter={(value) => <span style={{ color: "#94a3b8" }}>{value?.replace(/([A-Z])/g, " $1")}</span>}
                />
                <Area type="monotone" dataKey="newUsers" name="newUsers" stroke={BRAND_COLORS.primary} strokeWidth={2} fill="url(#gradNew)" dot={false} activeDot={{ r: 5, fill: BRAND_COLORS.primary }} />
                <Area type="monotone" dataKey="returningUsers" name="returningUsers" stroke={BRAND_COLORS.secondary} strokeWidth={2} fill="url(#gradReturning)" dot={false} activeDot={{ r: 5, fill: BRAND_COLORS.secondary }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </motion.div>

        {/* Stacked Bar + Session Line */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Stacked Bar — Event Types */}
          <ChartCard
            title="Event Type Breakdown"
            subtitle="Page views, clicks, and form submissions stacked"
          >
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }} barSize={range === "monthly" ? 28 : range === "weekly" ? 22 : 14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v))} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                  formatter={(value) => <span style={{ color: "#94a3b8" }}>{value?.replace(/([A-Z])/g, " $1")}</span>}
                />
                <Bar dataKey="pageViews" name="pageViews" stackId="a" fill={BRAND_COLORS.chartColors[0]} radius={[0, 0, 0, 0]} />
                <Bar dataKey="clicks" name="clicks" stackId="a" fill={BRAND_COLORS.chartColors[2]} radius={[0, 0, 0, 0]} />
                <Bar dataKey="formSubmits" name="formSubmits" stackId="a" fill={BRAND_COLORS.chartColors[3]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Line Chart — Session Duration */}
          <ChartCard
            title="Avg. Session Duration"
            subtitle="Minutes per session across the selected period"
          >
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={BRAND_COLORS.chartColors[2]} />
                    <stop offset="100%" stopColor={BRAND_COLORS.chartColors[3]} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}m`} domain={[0, "auto"]} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    return (
                      <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-3 shadow-2xl shadow-black/40">
                        <p className="text-xs font-semibold text-slate-400 mb-1">{label}</p>
                        <p className="text-sm font-bold text-cyan-400">{(payload[0]?.value ?? 0)}m avg session</p>
                      </div>
                    );
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="avgSession"
                  name="avgSession"
                  stroke="url(#gradLine)"
                  strokeWidth={2.5}
                  dot={{ fill: BRAND_COLORS.chartColors[2], r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: BRAND_COLORS.chartColors[2], strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </motion.div>

        {/* Top Events Table */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={scaleIn} className="bg-slate-900/60 border border-slate-800/60 rounded-2xl overflow-hidden backdrop-blur-sm">
            <div className="px-6 py-5 border-b border-slate-800/60">
              <h2 className="text-base font-semibold text-white">Top Events</h2>
              <p className="text-xs text-slate-500 mt-0.5">Most triggered events across all sessions this period</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800/40">
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Event</th>
                    <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Count</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3 hidden sm:table-cell">Share</th>
                    <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {(topEvents ?? []).map((row, i) => {
                    const isPositive = row.trend >= 0;
                    return (
                      <motion.tr
                        key={row.event}
                        variants={fadeInUp}
                        className="border-b border-slate-800/30 last:border-0 hover:bg-slate-800/30 transition-colors duration-150"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-md bg-slate-800 border border-slate-700/50 flex items-center justify-center text-xs font-bold text-slate-400">
                              {i + 1}
                            </span>
                            <span className="text-sm font-medium text-slate-200 font-mono">{row.event}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm font-semibold text-white">{(row.count ?? 0).toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 max-w-[120px] h-1.5 bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                                style={{ width: `${row.share ?? 0}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-400">{row.share ?? 0}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              isPositive
                                ? "bg-emerald-500/15 text-emerald-400"
                                : "bg-red-500/15 text-red-400"
                            }`}
                          >
                            {isPositive ? "+" : ""}{row.trend}%
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>

        {/* Funnel / Insight Strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              label: "Bounce Rate",
              value: "34.2%",
              note: "Users who left after one page",
              change: -4.1,
              bar: 34,
              color: "from-indigo-500 to-violet-500",
            },
            {
              label: "Pages / Session",
              value: "5.8",
              note: "Average pages viewed per visit",
              change: 11.3,
              bar: 58,
              color: "from-cyan-500 to-blue-500",
            },
            {
              label: "Goal Completion",
              value: "7.66%",
              note: "Visitors who completed a key action",
              change: -2.3,
              bar: 8,
              color: "from-emerald-500 to-teal-500",
            },
          ].map((item) => {
            const isPositive = item.change >= 0;
            return (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                whileHover={{ y: -2 }}
                className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-500 font-medium">{item.label}</p>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {isPositive ? "+" : ""}{item.change}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{item.value}</p>
                <p className="text-xs text-slate-600 mb-4">{item.note}</p>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.bar}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </main>
  );
}