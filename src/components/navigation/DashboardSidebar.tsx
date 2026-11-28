"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  FileText,
  Map,
  Briefcase,
  LayoutTemplate,
  Target,
  UserCheck,
  Plus,
  Menu,
  X,
  Sparkles,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { UserMenu } from "@/components/navigation/UserMenu";

export type DashboardTabId =
  | "resumes"
  | "roadmap"
  | "applications"
  | "templates"
  | "ats"
  | "profile";

interface DashboardSidebarProps {
  children?: React.ReactNode;
  activeTab?: DashboardTabId;
  onTabSelect?: (tab: DashboardTabId) => void;
}

export const DASHBOARD_NAV_ITEMS: {
  tabId: DashboardTabId;
  label: string;
  href: string;
  icon: React.ElementType;
  badge: string | null;
  badgeColor?: string;
}[] = [
  {
    tabId: "resumes",
    label: "My Resumes",
    href: "/dashboard",
    icon: FileText,
    badge: null,
  },
  {
    tabId: "roadmap",
    label: "Career Roadmap",
    href: "/dashboard?tab=roadmap",
    icon: Map,
    badge: "New",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  },
  {
    tabId: "applications",
    label: "Job Tracker",
    href: "/dashboard?tab=applications",
    icon: Briefcase,
    badge: null,
  },
  {
    tabId: "templates",
    label: "Templates",
    href: "/dashboard?tab=templates",
    icon: LayoutTemplate,
    badge: null,
  },
  {
    tabId: "ats",
    label: "ATS Checker",
    href: "/dashboard?tab=ats",
    icon: Target,
    badge: null,
  },
  {
    tabId: "profile",
    label: "Profile Settings",
    href: "/dashboard?tab=profile",
    icon: UserCheck,
    badge: null,
  },
];

function SidebarNavList({
  activeTabOverride,
  onTabSelect,
  onItemClick,
  variant = "desktop",
}: {
  activeTabOverride?: DashboardTabId;
  onTabSelect?: (tab: DashboardTabId) => void;
  onItemClick?: () => void;
  variant?: "desktop" | "mobile";
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlTab = searchParams.get("tab");

  const isItemActive = (item: (typeof DASHBOARD_NAV_ITEMS)[number]) => {
    if (activeTabOverride) {
      return activeTabOverride === item.tabId;
    }
    if (pathname === "/career-roadmap") return item.tabId === "roadmap";
    if (pathname === "/profile") return item.tabId === "profile";
    if (pathname === "/templates") return item.tabId === "templates";
    if (pathname === "/ats-checker") return item.tabId === "ats";
    if (pathname === "/dashboard") {
      if (!urlTab) return item.tabId === "resumes";
      return urlTab === item.tabId;
    }
    return false;
  };

  return (
    <div className={variant === "mobile" ? "space-y-1.5 pt-2" : "space-y-1"}>
      {variant === "desktop" && (
        <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 mb-2">
          Workspace
        </p>
      )}
      {DASHBOARD_NAV_ITEMS.map((item) => {
        const active = isItemActive(item);
        const Icon = item.icon;
        return (
          <Link
            key={item.tabId}
            href={item.href}
            onClick={(e) => {
              if (onTabSelect) {
                e.preventDefault();
                onTabSelect(item.tabId);
              }
              if (onItemClick) onItemClick();
            }}
            className={`flex items-center justify-between ${
              variant === "mobile" ? "px-3.5" : "px-3"
            } py-2.5 rounded-xl text-xs font-semibold transition-all group ${
              active
                ? "bg-gradient-to-r from-cyan-500/15 to-emerald-500/15 border border-cyan-500/30 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon
                className={`w-4 h-4 transition-colors ${
                  active
                    ? "text-cyan-400"
                    : "text-muted-foreground group-hover:text-cyan-400"
                }`}
              />
              <span>{item.label}</span>
            </div>
            {item.badge && (
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${
                  item.badgeColor || "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                }`}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function DashboardSidebar({
  children,
  activeTab,
  onTabSelect,
}: DashboardSidebarProps) {
  const { user, signOut } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-40 h-16 bg-background/85 backdrop-blur-xl border-b border-white/[0.08] px-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 text-muted-foreground hover:text-foreground rounded-xl bg-card border border-white/[0.08] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-xs shadow-md shadow-cyan-500/20">
              RF
            </div>
            <span className="font-extrabold text-base tracking-tight text-foreground">
              Resume<span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Forge</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <UserMenu />
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer Content */}
      <div
        className={`md:hidden fixed top-0 left-0 bottom-0 z-50 w-72 bg-card border-r border-white/[0.08] p-5 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
            <Link href="/" onClick={() => setIsMobileOpen(false)} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-xs shadow-md shadow-cyan-500/20">
                RF
              </div>
              <span className="font-extrabold text-base tracking-tight text-foreground">
                Resume<span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Forge</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <Link href="/onboarding" onClick={() => setIsMobileOpen(false)}>
            <button className="w-full h-10 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 font-extrabold text-xs shadow-md shadow-cyan-500/20 flex items-center justify-center gap-2 hover:opacity-95 transition-all">
              <Plus className="w-4 h-4" />
              <span>Create New Resume</span>
            </button>
          </Link>

          <Suspense fallback={null}>
            <SidebarNavList
              variant="mobile"
              activeTabOverride={activeTab}
              onTabSelect={onTabSelect}
              onItemClick={() => setIsMobileOpen(false)}
            />
          </Suspense>
        </div>

        {user && (
          <div className="pt-4 border-t border-white/[0.06] space-y-2">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-xs font-bold">
                {user.email?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="overflow-hidden flex-1">
                <p className="text-xs font-bold text-foreground truncate">
                  {user.user_metadata?.full_name || user.email?.split("@")[0] || "User"}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsMobileOpen(false);
                signOut();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>

      {/* Desktop Left Sidebar (Sticky) */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 min-h-screen sticky top-0 h-screen bg-card/70 backdrop-blur-xl border-r border-white/[0.08] p-5 justify-between z-30">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-xs shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                RF
              </div>
              <span className="font-black text-lg tracking-tight text-foreground">
                Resume<span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Forge</span>
              </span>
            </Link>
          </div>

          <Link href="/onboarding" className="block">
            <button className="w-full h-10 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-extrabold text-xs shadow-md shadow-cyan-500/20 flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create New Resume</span>
            </button>
          </Link>

          <Suspense fallback={null}>
            <SidebarNavList
              variant="desktop"
              activeTabOverride={activeTab}
              onTabSelect={onTabSelect}
            />
          </Suspense>

          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-emerald-500/5 to-transparent border border-cyan-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>All-in-One Workspace</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Switch instantaneously between Resumes, Templates, ATS Scanner, Roadmaps &amp; Job Tracker.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.06] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-xs font-bold shrink-0">
                {user?.email?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-foreground truncate">
                  {user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User"}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">{user?.email || "Guest"}</p>
              </div>
            </div>
            <UserMenu />
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        {children}
      </div>
    </div>
  );
}
