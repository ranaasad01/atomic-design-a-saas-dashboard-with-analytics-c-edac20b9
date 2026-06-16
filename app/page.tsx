"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ArrowRight, TrendingUp, Users, Activity, Star, Check, Sparkles, BarChart as BarChartIcon, Shield, Zap, Globe, ChevronRight } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION, BRAND_COLORS } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline Mock Data ────────────────────────────────────────────────────────

const revenueData = [
  { name: "Jan", revenue: 42000, users: 1200 },
  { name: "Feb", revenue: 51000, users: 1450 },
  { name: "Mar", revenue: 47000, users: 1380 },
  { name: "Apr", revenue: 63000, users: 1820 },
  { name: "May", revenue: 71000, users: 2100 },
  { name: "Jun", revenue: 68000, users: 2050 },
  { name: "Jul", revenue: 84000, users: 2480 },
  { name: "Aug", revenue: 92000, users: 2760 },
];

const channelData = [
  { name: "Organic", value: 38 },
  { name: "Paid", value: 27 },
  { name: "Referral", value: 19 },
  { name: "Direct", value: 16 },
];

const weeklyData = [
  { name: "Mon", sessions: 3200 },
  { name: "Tue", sessions: 4100 },
  { name: "Wed", sessions: 3800 },
  { name: "Thu", sessions: 5200 },
  { name: "Fri", sessions: 4700 },
  { name: "Sat", sessions: 2900 },
  { name: "Sun", sessions: 2400 },
];

const kpis = [
  { label: "Monthly Revenue", value: "$92,400", change: "+18.4%", up: true },
  { label: "Active Users", value: "27,640", change: "+12.1%", up: true },
  { label: "Conversion Rate", value: "4.83%", change: "+0.6%", up: true },
  { label: "Churn Rate", value: "1.2%", change: "-0.3%", up: false },
];

const features = [
  {
    icon: Activity,
    title: "Real-Time KPIs",
    description:
      "Monitor revenue, signups, and engagement as they happen. Live data refreshes every 30 seconds so you're never flying blind.",
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/25",
  },
  {
    icon: BarChartIcon,
    title: "Advanced Analytics",
    description:
      "Drill into cohort analysis, funnel conversion, and attribution models. Understand exactly where growth comes from.",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/25",
  },
  {
    icon: Users,
    title: "User Intelligence",
    description:
      "Segment your audience by behavior, plan, geography, and lifecycle stage. Build targeted campaigns with precision.",
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/25",
  },
  {
    icon: TrendingUp,
    title: "Revenue Forecasting",
    description:
      "ML-powered projections surface trends before they become problems. Predict MRR, ARR, and expansion revenue.",
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/25",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. Role-based access, audit logs, SSO, and end-to-end encryption keep your data safe.",
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/25",
  },
  {
    icon: Zap,
    title: "Instant Integrations",
    description:
      "Connect Stripe, Salesforce, HubSpot, Segment, and 80+ tools in minutes. No engineering required.",
    color: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/25",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Growth",
    company: "Vercel",
    avatar: "SC",
    avatarColor: "from-indigo-500 to-violet-600",
    quote:
      "Pulse Analytics replaced four separate tools for us. The revenue forecasting alone saved us from a pricing mistake that would have cost $200k.",
    stars: 5,
  },
  {
    name: "Marcus Rivera",
    role: "CTO",
    company: "Linear",
    avatar: "MR",
    avatarColor: "from-cyan-500 to-blue-600",
    quote:
      "The real-time dashboards are stunning. Our board meetings are now data-driven conversations instead of gut-feel debates. Night and day difference.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "VP Product",
    company: "Notion",
    avatar: "PN",
    avatarColor: "from-emerald-500 to-teal-600",
    quote:
      "User segmentation in Pulse is leagues ahead of anything we tried before. We identified a high-value cohort that now drives 40% of our expansion revenue.",
    stars: 5,
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    description: "Perfect for early-stage startups tracking core metrics.",
    features: [
      "Up to 10,000 tracked users",
      "5 dashboards",
      "7-day data retention",
      "Slack & email alerts",
      "Standard integrations",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    description: "For scaling teams that need deeper analytics and collaboration.",
    features: [
      "Up to 100,000 tracked users",
      "Unlimited dashboards",
      "1-year data retention",
      "Advanced segmentation",
      "All 80+ integrations",
      "Revenue forecasting",
      "Priority support",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated infrastructure, SLAs, and white-glove onboarding.",
    features: [
      "Unlimited tracked users",
      "Unlimited data retention",
      "SSO & SAML",
      "SOC 2 audit logs",
      "Custom integrations",
      "Dedicated CSM",
      "99.99% uptime SLA",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

const stats = [
  { value: "12,000+", label: "Companies trust Pulse" },
  { value: "$4.2B", label: "Revenue tracked monthly" },
  { value: "99.98%", label: "Platform uptime" },
  { value: "< 30s", label: "Data refresh latency" },
];

// ─── Custom Tooltip ──────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-semibold text-white">
          {p.name === "revenue" ? `$${(p.value ?? 0).toLocaleString()}` : (p.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ─── Page Component ──────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"revenue" | "users">("revenue");

  return (
    <main className="bg-slate-950 text-white overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-16 overflow-hidden">
        {/* Background glow blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-cyan-600/6 rounded-full blur-[100px]" />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Now with AI-powered forecasting
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6"
          >
            <span className="text-white">Analytics that</span>
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              drive decisions
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {APP_DESCRIPTION}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/dashboard">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow duration-300 cursor-pointer"
              >
                Open Dashboard
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
            <Link href="/analytics">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 font-semibold text-base hover:bg-slate-800 hover:border-slate-600 transition-all duration-200 cursor-pointer"
              >
                View Analytics
                <ChevronRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>

          {/* Mini KPI strip */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {kpis.map((kpi) => (
              <motion.div
                key={kpi.label}
                variants={scaleIn}
                whileHover={{ y: -3, scale: 1.02 }}
                className="bg-slate-900/70 border border-slate-800/60 rounded-2xl px-4 py-4 text-center backdrop-blur-sm"
              >
                <p className="text-2xl font-bold text-white mb-0.5">{kpi.value}</p>
                <p className="text-xs text-slate-500 mb-1">{kpi.label}</p>
                <span
                  className={`text-xs font-semibold ${
                    kpi.up ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {kpi.change}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Live Chart Preview ────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Your data, beautifully visualized
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Interactive charts that update in real time. Switch between metrics, zoom into date ranges, and export with one click.
            </p>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="bg-slate-900/80 border border-slate-800/60 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/40 backdrop-blur-sm"
          >
            {/* Tab switcher */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Revenue & Growth</h3>
                <p className="text-sm text-slate-500">Jan – Aug 2024</p>
              </div>
              <div className="flex gap-2 bg-slate-800/60 rounded-xl p-1">
                {(["revenue", "users"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === tab
                        ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab === "revenue" ? "Revenue" : "Users"}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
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
                    tickFormatter={(v: number) =>
                      activeTab === "revenue" ? `$${(v / 1000).toFixed(0)}k` : `${(v / 1000).toFixed(1)}k`
                    }
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey={activeTab === "revenue" ? "revenue" : "users"}
                    name={activeTab}
                    stroke={activeTab === "revenue" ? "#6366f1" : "#06b6d4"}
                    strokeWidth={2.5}
                    fill={activeTab === "revenue" ? "url(#colorRevenue)" : "url(#colorUsers)"}
                    dot={false}
                    activeDot={{ r: 5, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Bottom mini charts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-8 border-t border-slate-800/60">
              {/* Weekly sessions bar */}
              <div>
                <p className="text-sm font-medium text-slate-300 mb-3">Weekly Sessions</p>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="sessions" name="sessions" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Channel pie */}
              <div>
                <p className="text-sm font-medium text-slate-300 mb-3">Traffic Channels</p>
                <div className="flex items-center gap-4">
                  <div className="h-32 w-32 flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={channelData}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={52}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {channelData.map((_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={BRAND_COLORS.chartColors[index % BRAND_COLORS.chartColors.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-col gap-2">
                    {channelData.map((item, index) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: BRAND_COLORS.chartColors[index % BRAND_COLORS.chartColors.length] }}
                        />
                        <span className="text-xs text-slate-400">{item.name}</span>
                        <span className="text-xs font-semibold text-slate-200 ml-auto">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────────── */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-y border-slate-800/40">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp}>
                <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-sm font-medium mb-4">
              <Globe className="w-3.5 h-3.5" />
              Everything you need
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Built for modern SaaS teams
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              From early-stage startups to enterprise scale — Pulse gives every team the analytics infrastructure to grow with confidence.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={scaleIn}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 hover:border-slate-700/80 hover:bg-slate-900/80 transition-all duration-300"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg ${feature.glow} mb-5`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Loved by data-driven teams
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Join thousands of companies that use Pulse to make faster, smarter decisions every day.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 flex flex-col gap-4"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-800/60">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Start free for 14 days. No credit card required. Upgrade when you're ready to scale.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          >
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                className={`relative rounded-2xl p-6 flex flex-col gap-5 ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-indigo-600/20 to-violet-600/10 border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/20"
                    : "bg-slate-900/60 border border-slate-800/60"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-xs font-semibold shadow-lg shadow-indigo-500/30">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mb-3">{plan.description}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    {plan.period && <span className="text-slate-500 text-sm mb-1">{plan.period}</span>}
                  </div>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/dashboard">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
                        : "bg-slate-800/80 border border-slate-700/60 text-slate-200 hover:bg-slate-800 hover:border-slate-600"
                    }`}
                  >
                    {plan.cta}
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-cyan-600/10 border border-indigo-500/30 p-10 sm:p-14 text-center shadow-2xl shadow-indigo-500/10"
          >
            {/* Glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-indigo-600/15 rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                Start making data-driven decisions today
              </h2>
              <p className="text-slate-300 max-w-xl mx-auto mb-8 text-base leading-relaxed">
                Join 12,000+ companies already using {APP_NAME} to track growth, reduce churn, and accelerate revenue. Free 14-day trial — no credit card needed.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard">
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-base shadow-lg shadow-indigo-500/40 hover:shadow-indigo-500/60 transition-shadow duration-300 cursor-pointer"
                  >
                    Get started free
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
                <Link href="/analytics">
                  <motion.span
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200 cursor-pointer"
                  >
                    See live demo
                    <ChevronRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}