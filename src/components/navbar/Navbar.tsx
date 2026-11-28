"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";
import { supabase } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  LogOut,
  User,
  Menu,
  X,
  ShieldCheck,
  Map,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  const { user, isLoading, isGuest, signOut } = useAuth();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user?.id) {
      supabase
        .from("profiles")
        .select("is_admin, role")
        .eq("id", user.id)
        .maybeSingle()
        .then(({ data }) => {
          const p = data as { is_admin?: boolean | string | null; role?: string | null } | null;
          if (p && (p.is_admin === true || p.is_admin === "true" || p.role === "admin")) {
            setIsAdmin(true);
          }
        });
    } else {
      queueMicrotask(() => setIsAdmin(false));
    }
  }, [user?.id]);

  const isLoggedIn = !!user;

  const getInitials = () => {
    if (isGuest) return "G";
    const email = user?.email ?? "";
    return email.charAt(0).toUpperCase() || "U";
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <BrandLogoIcon size={32} className="w-8 h-8 rounded-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform" />
            <span className="font-extrabold text-base tracking-tight text-foreground">
              Resume<span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">Forge</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {!isLoggedIn && !isLoading && (
              <>
                <Link
                  href="/#features"
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                >
                  Features
                </Link>
                <Link
                  href="/templates"
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                >
                  Templates
                </Link>
                <Link
                  href="/ats-checker"
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                >
                  ATS Checker
                </Link>
              </>
            )}

            {isLoggedIn && (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link
                  href="/career-roadmap"
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                >
                  <Map className="w-4 h-4 text-cyan-400" />
                  <span>Roadmaps</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 font-bold uppercase tracking-wider">
                    New
                  </span>
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded-lg hover:bg-sky-500/15 hover:text-sky-300 transition-all"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Admin Panel
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isLoading ? (
              <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
            ) : isLoggedIn ? (
              /* Logged-in: avatar dropdown */
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                  <Avatar className="w-8 h-8 border border-white/[0.1]">
                    <AvatarImage
                      src={
                        user?.user_metadata?.avatar_url ||
                        user?.user_metadata?.picture ||
                        user?.user_metadata?.avatar ||
                        user?.user_metadata?.photoUrl
                      }
                      alt="Profile"
                      referrerPolicy="no-referrer"
                    />
                    <AvatarFallback className="bg-amber-500/15 text-amber-400 text-xs font-medium">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium truncate">
                      {isGuest ? "Guest User" : user?.email ?? "User"}
                    </p>
                    {isGuest && (
                      <p className="text-xs text-muted-foreground">
                        Sign up to save progress
                      </p>
                    )}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => router.push("/dashboard")}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push("/career-roadmap")}
                    className="flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Map className="w-4 h-4 text-cyan-400" />
                      <span>Career Roadmap</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 font-bold uppercase tracking-wider">
                      New
                    </span>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem
                      onClick={() => router.push("/admin")}
                      className="flex items-center gap-2 cursor-pointer text-sky-400 focus:text-sky-300 focus:bg-sky-500/10 font-semibold"
                    >
                      <ShieldCheck className="w-4 h-4 text-sky-400" />
                      Admin Panel
                    </DropdownMenuItem>
                  )}
                  {!isGuest && (
                    <DropdownMenuItem
                      onClick={() => router.push("/profile")}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      Profile & Settings
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={signOut}
                    variant="destructive"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              /* Logged-out: login + CTA */
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-extrabold bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl transition-all shadow-md shadow-sky-500/20"
                >
                  Get Started Free
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.06] py-4 space-y-2">
            {!isLoggedIn && !isLoading && (
              <>
                <Link
                  href="/#features"
                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Features
                </Link>
                <Link
                  href="/templates"
                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Templates
                </Link>
                <Link
                  href="/ats-checker"
                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  ATS Checker
                </Link>
                <div className="pt-2 space-y-2">
                  <Link
                    href="/login"
                    className="block w-full text-center px-4 py-2.5 text-sm font-extrabold bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl transition-all shadow-md shadow-sky-500/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get Started Free
                  </Link>
                </div>
              </>
            )}
            {isLoggedIn && (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link
                  href="/career-roadmap"
                  className="flex items-center justify-between px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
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
                    className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors rounded-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Admin Panel
                  </Link>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
