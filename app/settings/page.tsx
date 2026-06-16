"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Bell, CreditCard, Camera, Mail, FileText, Check, ChevronRight, Shield, Zap, Star, AlertCircle, Upload } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { BRAND_COLORS, APP_NAME } from "@/lib/data";

// ─── Types ───────────────────────────────────────────────────────────────────

type Tab = "profile" | "notifications" | "billing";

interface ProfileState {
  name: string;
  email: string;
  bio: string;
  role: string;
  company: string;
  website: string;
}

interface NotificationState {
  emailWeeklyDigest: boolean;
  emailProductUpdates: boolean;
  emailSecurityAlerts: boolean;
  pushNewFeatures: boolean;
  pushUsageAlerts: boolean;
  pushTeamActivity: boolean;
  inAppMessages: boolean;
  inAppMentions: boolean;
  inAppBillingAlerts: boolean;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function TabButton({
  id,
  active,
  icon: Icon,
  label,
  onClick,
}: {
  id: Tab;
  active: boolean;
  icon: React.ElementType;
  label: string;
  onClick: (id: Tab) => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onClick(id)}
      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 w-full md:w-auto ${
        active
          ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 shadow-sm shadow-indigo-500/10"
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
      }`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      {label}
    </motion.button>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-sm"
    >
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-100">{title}</h3>
        {description && (
          <p className="text-sm text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      {children}
    </motion.div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? ""}
        className="bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
      />
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-slate-800/50 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-200">{label}</p>
        {description && (
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={() => onChange(!checked)}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 ${
          checked ? "bg-indigo-500" : "bg-slate-700"
        }`}
        role="switch"
        aria-checked={checked}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md ${
            checked ? "left-[calc(100%-1.375rem)]" : "left-0.5"
          }`}
        />
      </motion.button>
    </div>
  );
}

// ─── Profile Tab ─────────────────────────────────────────────────────────────

function ProfileTab() {
  const [profile, setProfile] = useState<ProfileState>({
    name: "Alexandra Chen",
    email: "alex.chen@pulseanalytics.io",
    bio: "Product lead at Pulse Analytics. Passionate about data-driven decisions and beautiful UX.",
    role: "Product Manager",
    company: "Pulse Analytics",
    website: "https://pulseanalytics.io",
  });
  const [saved, setSaved] = useState(false);

  const update = (field: keyof ProfileState) => (value: string) =>
    setProfile((prev) => ({ ...prev, [field]: value }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Avatar */}
      <SectionCard
        title="Profile Photo"
        description="Upload a photo to personalize your account."
      >
        <div className="flex items-center gap-5">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 text-2xl font-bold text-white select-none">
              {(profile.name ?? "U").charAt(0)}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:text-indigo-300 hover:border-indigo-500/50 transition-colors duration-200"
              aria-label="Upload photo"
            >
              <Camera className="w-3.5 h-3.5" />
            </motion.button>
          </div>
          <div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700/60 rounded-xl text-sm text-slate-300 hover:text-indigo-300 hover:border-indigo-500/40 transition-all duration-200"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload new photo
            </motion.button>
            <p className="text-xs text-slate-500 mt-1.5">
              JPG, PNG or GIF · Max 2 MB
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Personal Info */}
      <SectionCard
        title="Personal Information"
        description="Update your name, email, and public bio."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label="Full Name"
            value={profile.name}
            onChange={update("name")}
            placeholder="Your full name"
          />
          <InputField
            label="Email Address"
            value={profile.email}
            onChange={update("email")}
            type="email"
            placeholder="you@example.com"
          />
          <InputField
            label="Role / Title"
            value={profile.role}
            onChange={update("role")}
            placeholder="e.g. Product Manager"
          />
          <InputField
            label="Company"
            value={profile.company}
            onChange={update("company")}
            placeholder="Your company name"
          />
          <div className="sm:col-span-2">
            <InputField
              label="Website"
              value={profile.website}
              onChange={update("website")}
              placeholder="https://yoursite.com"
              hint="Include https:// for a valid URL."
            />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Bio</label>
            <textarea
              value={profile.bio}
              onChange={(e) => update("bio")(e.target.value)}
              rows={3}
              placeholder="Tell your team a little about yourself…"
              className="bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 resize-none"
            />
            <p className="text-xs text-slate-500">
              {(profile.bio ?? "").length} / 200 characters
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Save Button */}
      <motion.div variants={fadeInUp} className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg ${
            saved
              ? "bg-emerald-500 text-white shadow-emerald-500/25"
              : "bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-500/25"
          }`}
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" />
              Saved!
            </>
          ) : (
            "Save Changes"
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ─── Notifications Tab ────────────────────────────────────────────────────────

function NotificationsTab() {
  const [notifs, setNotifs] = useState<NotificationState>({
    emailWeeklyDigest: true,
    emailProductUpdates: true,
    emailSecurityAlerts: true,
    pushNewFeatures: false,
    pushUsageAlerts: true,
    pushTeamActivity: false,
    inAppMessages: true,
    inAppMentions: true,
    inAppBillingAlerts: true,
  });
  const [saved, setSaved] = useState(false);

  const toggle = (key: keyof NotificationState) => (value: boolean) =>
    setNotifs((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Email Notifications */}
      <SectionCard
        title="Email Notifications"
        description="Choose which emails you'd like to receive from Pulse Analytics."
      >
        <div className="flex items-center gap-2 mb-4 px-3 py-2.5 bg-indigo-500/8 border border-indigo-500/20 rounded-xl">
          <Mail className="w-4 h-4 text-indigo-400 flex-shrink-0" />
          <p className="text-xs text-indigo-300">
            Emails are sent to{" "}
            <span className="font-semibold">alex.chen@pulseanalytics.io</span>
          </p>
        </div>
        <ToggleSwitch
          checked={notifs.emailWeeklyDigest}
          onChange={toggle("emailWeeklyDigest")}
          label="Weekly Digest"
          description="A summary of your key metrics every Monday morning."
        />
        <ToggleSwitch
          checked={notifs.emailProductUpdates}
          onChange={toggle("emailProductUpdates")}
          label="Product Updates"
          description="New features, improvements, and release notes."
        />
        <ToggleSwitch
          checked={notifs.emailSecurityAlerts}
          onChange={toggle("emailSecurityAlerts")}
          label="Security Alerts"
          description="Unusual login attempts or account changes."
        />
      </SectionCard>

      {/* Push Notifications */}
      <SectionCard
        title="Push Notifications"
        description="Real-time alerts delivered to your browser or mobile device."
      >
        <ToggleSwitch
          checked={notifs.pushNewFeatures}
          onChange={toggle("pushNewFeatures")}
          label="New Features"
          description="Be the first to know when we ship something new."
        />
        <ToggleSwitch
          checked={notifs.pushUsageAlerts}
          onChange={toggle("pushUsageAlerts")}
          label="Usage Threshold Alerts"
          description="Notify me when I approach plan limits."
        />
        <ToggleSwitch
          checked={notifs.pushTeamActivity}
          onChange={toggle("pushTeamActivity")}
          label="Team Activity"
          description="When teammates join, leave, or change permissions."
        />
      </SectionCard>

      {/* In-App Notifications */}
      <SectionCard
        title="In-App Notifications"
        description="Control what appears in your notification center inside the dashboard."
      >
        <ToggleSwitch
          checked={notifs.inAppMessages}
          onChange={toggle("inAppMessages")}
          label="Direct Messages"
          description="Messages from teammates and support."
        />
        <ToggleSwitch
          checked={notifs.inAppMentions}
          onChange={toggle("inAppMentions")}
          label="Mentions & Comments"
          description="When someone @mentions you in a report or comment."
        />
        <ToggleSwitch
          checked={notifs.inAppBillingAlerts}
          onChange={toggle("inAppBillingAlerts")}
          label="Billing Alerts"
          description="Invoice generated, payment failed, or plan changed."
        />
      </SectionCard>

      {/* Save */}
      <motion.div variants={fadeInUp} className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg ${
            saved
              ? "bg-emerald-500 text-white shadow-emerald-500/25"
              : "bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-500/25"
          }`}
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" />
              Preferences Saved!
            </>
          ) : (
            "Save Preferences"
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ─── Billing Tab ──────────────────────────────────────────────────────────────

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    description: "For individuals and small experiments.",
    features: ["Up to 3 dashboards", "7-day data retention", "1 team member", "Community support"],
    icon: Star,
    color: "text-slate-400",
    border: "border-slate-700/60",
    badge: null,
  },
  {
    id: "pro",
    name: "Pro",
    price: 49,
    description: "For growing teams that need more power.",
    features: ["Unlimited dashboards", "90-day data retention", "Up to 10 members", "Priority email support", "Custom alerts"],
    icon: Zap,
    color: "text-indigo-400",
    border: "border-indigo-500/40",
    badge: "Current Plan",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 199,
    description: "For large organizations with advanced needs.",
    features: ["Unlimited everything", "2-year data retention", "Unlimited members", "Dedicated support", "SSO & SAML", "SLA guarantee"],
    icon: Shield,
    color: "text-violet-400",
    border: "border-violet-500/30",
    badge: "Most Popular",
  },
];

function BillingTab() {
  const [currentPlan] = useState("pro");
  const [selectedPlan, setSelectedPlan] = useState("pro");

  const usageItems = [
    { label: "Dashboards", used: 7, total: 999, unit: "" },
    { label: "Team Members", used: 4, total: 10, unit: "" },
    { label: "API Calls", used: 82400, total: 100000, unit: "" },
    { label: "Data Retention", used: 67, total: 90, unit: " days" },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Current Plan Summary */}
      <SectionCard
        title="Current Plan"
        description="You are on the Pro plan, billed monthly."
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-indigo-500/8 border border-indigo-500/20 rounded-xl mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-100">Pro Plan</p>
              <p className="text-xs text-slate-400">$49 / month · Renews Jan 15, 2025</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 rounded-full text-xs font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
            Active
          </span>
        </div>

        {/* Usage Bars */}
        <div className="space-y-4">
          {usageItems.map((item) => {
            const pct = Math.min(100, Math.round(((item.used ?? 0) / (item.total ?? 1)) * 100));
            const isHigh = pct >= 80;
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-300">{item.label}</span>
                  <span className={`text-xs font-semibold ${isHigh ? "text-amber-400" : "text-slate-400"}`}>
                    {(item.used ?? 0).toLocaleString()}{item.unit} / {(item.total ?? 0).toLocaleString()}{item.unit}
                  </span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                    className={`h-full rounded-full ${
                      isHigh
                        ? "bg-gradient-to-r from-amber-500 to-orange-500"
                        : "bg-gradient-to-r from-indigo-500 to-violet-500"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {usageItems.some((i) => Math.round(((i.used ?? 0) / (i.total ?? 1)) * 100) >= 80) && (
          <div className="flex items-start gap-2.5 mt-4 p-3 bg-amber-500/8 border border-amber-500/25 rounded-xl">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-300">
              You're approaching your API call limit. Consider upgrading to Enterprise for unlimited usage.
            </p>
          </div>
        )}
      </SectionCard>

      {/* Plan Selection */}
      <SectionCard
        title="Change Plan"
        description="Select the plan that best fits your team's needs."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.id;
            const isCurrent = currentPlan === plan.id;
            return (
              <motion.button
                key={plan.id}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative text-left p-4 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? `${plan.border} bg-slate-800/80 shadow-lg`
                    : "border-slate-800/60 bg-slate-800/30 hover:bg-slate-800/60"
                }`}
              >
                {plan.badge && (
                  <span className={`absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full ${
                    isCurrent
                      ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                      : "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                  }`}>
                    {plan.badge}
                  </span>
                )}
                <div className={`w-8 h-8 rounded-lg bg-slate-700/60 flex items-center justify-center mb-3 ${plan.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold text-slate-100 mb-0.5">{plan.name}</p>
                <p className="text-xl font-bold text-white mb-1">
                  {plan.price === 0 ? "Free" : `$${plan.price}`}
                  {plan.price > 0 && <span className="text-xs font-normal text-slate-400">/mo</span>}
                </p>
                <p className="text-xs text-slate-500 mb-3">{plan.description}</p>
                <ul className="space-y-1.5">
                  {(plan.features ?? []).map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Check className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {isSelected && (
                  <motion.div
                    layoutId="plan-selected"
                    className="absolute inset-0 rounded-xl ring-2 ring-indigo-500/50 pointer-events-none"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {selectedPlan !== currentPlan && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center justify-between p-3.5 bg-indigo-500/8 border border-indigo-500/20 rounded-xl"
          >
            <p className="text-sm text-slate-300">
              Switch to{" "}
              <span className="font-semibold text-indigo-300">
                {plans.find((p) => p.id === selectedPlan)?.name ?? ""}
              </span>{" "}
              plan?
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold rounded-xl transition-colors duration-200 shadow-lg shadow-indigo-500/25"
            >
              Upgrade Now
              <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>
        )}
      </SectionCard>

      {/* Payment Method */}
      <SectionCard
        title="Payment Method"
        description="Manage your billing information and invoices."
      >
        <div className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 bg-gradient-to-r from-blue-600 to-blue-400 rounded-md flex items-center justify-center">
              <CreditCard className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">Visa ending in 4242</p>
              <p className="text-xs text-slate-500">Expires 08 / 2027</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200 px-3 py-1.5 rounded-lg hover:bg-indigo-500/10"
          >
            Update
          </motion.button>
        </div>

        {/* Recent Invoices */}
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
          Recent Invoices
        </p>
        <div className="space-y-2">
          {[
            { date: "Dec 15, 2024", amount: "$49.00", status: "Paid" },
            { date: "Nov 15, 2024", amount: "$49.00", status: "Paid" },
            { date: "Oct 15, 2024", amount: "$49.00", status: "Paid" },
          ].map((inv) => (
            <div
              key={inv.date}
              className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-slate-800/50 transition-colors duration-150 group"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-slate-500 group-hover:text-slate-400 transition-colors" />
                <span className="text-sm text-slate-300">{inv.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-200">{inv.amount}</span>
                <span className="text-xs px-2 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 rounded-full">
                  {inv.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <main className="min-h-screen bg-slate-950 pt-8 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">
            Settings
          </h1>
          <p className="text-slate-400 text-sm">
            Manage your account preferences, notifications, and billing for{" "}
            <span className="text-indigo-300 font-medium">{APP_NAME}</span>.
          </p>
        </motion.div>

        {/* Tab Bar */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-2 mb-7 p-1.5 bg-slate-900/60 border border-slate-800/60 rounded-2xl backdrop-blur-sm w-full sm:w-fit"
        >
          {TABS.map((tab) => (
            <TabButton
              key={tab.id}
              id={tab.id}
              active={activeTab === tab.id}
              icon={tab.icon}
              label={tab.label}
              onClick={setActiveTab}
            />
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {activeTab === "profile" && <ProfileTab />}
            {activeTab === "notifications" && <NotificationsTab />}
            {activeTab === "billing" && <BillingTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}