"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase/client";
import { User, LayoutDashboard, UserCheck, LogOut, ChevronDown, ShieldCheck, Map } from "lucide-react";

// Cache fetched profile metadata in module memory to avoid duplicate Supabase calls across mounts
const profileCache = new globalThis.Map<string, { avatarUrl: string | null; isAdmin: boolean }>();

export function UserMenu() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const cached = user?.id ? profileCache.get(user.id) : undefined;
  const [dbAvatarUrl, setDbAvatarUrl] = useState<string | null>(cached?.avatarUrl ?? null);
  const [isAdmin, setIsAdmin] = useState(cached?.isAdmin ?? false);
  const [imgError, setImgError] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!user?.id || profileCache.has(user.id)) return;
    let isCancelled = false;

    supabase
      .from("profiles")
      .select("avatar_url, name, is_admin, role")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (isCancelled) return;
        const profile = data as {
          avatar_url?: string | null;
          name?: string | null;
          is_admin?: boolean | string | null;
          role?: string | null;
        } | null;

        const avatarUrl = profile?.avatar_url || null;
        const adminFlag = Boolean(
          profile &&
            (profile.is_admin === true ||
              profile.is_admin === "true" ||
              profile.role === "admin")
        );

        profileCache.set(user.id, { avatarUrl, isAdmin: adminFlag });
        if (avatarUrl) setDbAvatarUrl(avatarUrl);
        if (adminFlag) setIsAdmin(true);
      });

    return () => {
      isCancelled = true;
    };
  }, [user?.id]);

  if (!user) return null;

  const email = user.email || "";
  const fullName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.user_metadata?.user_name ||
    email.split("@")[0] ||
    "User";

  const rawAvatarUrl =
    dbAvatarUrl ||
    user.user_metadata?.avatar_url ||
    user.user_metadata?.picture ||
    user.user_metadata?.avatar ||
    user.user_metadata?.photoUrl ||
    user.user_metadata?.image ||
    null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-full bg-card border border-white/[0.08] hover:border-violet-400/35 text-foreground/80 transition-all text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-cyan-500/40 shadow-xs group cursor-pointer"
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-violet-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-[10px] font-bold overflow-hidden shrink-0">
          {rawAvatarUrl && !imgError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={rawAvatarUrl}
              alt={fullName}
              className="w-full h-full object-cover rounded-full"
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
            />
          ) : (
            <User className="w-3.5 h-3.5 text-cyan-400" />
          )}
        </div>
        <span className="truncate max-w-[120px] hidden sm:inline text-foreground/80 font-medium">
          {fullName}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-card/95 backdrop-blur-xl border border-white/[0.08] shadow-2xl p-2 z-50 text-foreground space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-3 py-2 border-b border-white/[0.06] mb-1 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-violet-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-xs font-bold overflow-hidden shrink-0">
              {rawAvatarUrl && !imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={rawAvatarUrl}
                  alt={fullName}
                  className="w-full h-full object-cover rounded-full"
                  onError={() => setImgError(true)}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <User className="w-4 h-4 text-cyan-400" />
              )}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-foreground truncate">{fullName}</p>
              <p className="text-[11px] text-muted-foreground truncate">{email}</p>
            </div>
          </div>

          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-foreground/70 hover:text-foreground hover:bg-white/[0.04] transition-colors"
          >
            <LayoutDashboard className="w-4 h-4 text-cyan-400" />
            <span>Dashboard</span>
          </Link>

          <Link
            href="/dashboard?tab=roadmap"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-foreground/70 hover:text-foreground hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Map className="w-4 h-4 text-cyan-400" />
              <span>Career Roadmap</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 font-bold uppercase tracking-wider">
              New
            </span>
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>Admin Panel</span>
            </Link>
          )}

          <Link
            href="/dashboard?tab=profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-foreground/70 hover:text-foreground hover:bg-white/[0.04] transition-colors"
          >
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Profile &amp; Avatar Settings</span>
          </Link>

          <div className="border-t border-white/[0.06] my-1 pt-1">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                signOut();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors text-left cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
