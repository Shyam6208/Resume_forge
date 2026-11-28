export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Mobile Header Skeleton */}
      <header className="md:hidden sticky top-0 z-40 h-16 bg-card/85 backdrop-blur-xl border-b border-white/[0.08] px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/[0.06] animate-pulse motion-reduce:animate-none" />
          <div className="w-7 h-7 rounded-lg bg-white/[0.08] animate-pulse motion-reduce:animate-none" />
          <div className="w-24 h-4 rounded bg-white/[0.08] animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="w-8 h-8 rounded-full bg-white/[0.08] animate-pulse motion-reduce:animate-none" />
      </header>

      {/* Desktop Left Sidebar Skeleton (matches w-64 DashboardSidebar) */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 min-h-screen sticky top-0 h-screen bg-card/70 border-r border-white/[0.08] p-5 justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 pb-2">
            <div className="w-8 h-8 rounded-xl bg-white/[0.08] animate-pulse motion-reduce:animate-none" />
            <div className="w-28 h-5 rounded bg-white/[0.08] animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="w-full h-10 rounded-xl bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-violet-600/20 animate-pulse motion-reduce:animate-none" />
          <div className="space-y-2 pt-2">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={`nav-${item}`}
                className="h-10 w-full rounded-xl bg-white/[0.04] border border-white/[0.04] animate-pulse motion-reduce:animate-none"
              />
            ))}
          </div>
        </div>
        <div className="h-24 w-full rounded-2xl bg-white/[0.04] border border-white/[0.06] animate-pulse motion-reduce:animate-none" />
      </aside>

      {/* Main Content Area Skeleton */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Sticky Top Header Skeleton */}
        <header className="hidden md:flex sticky top-0 z-30 w-full h-16 bg-background/85 backdrop-blur-xl border-b border-white/[0.08] px-8 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-4 w-24 bg-white/[0.06] rounded animate-pulse motion-reduce:animate-none" />
            <div className="h-7 w-72 bg-white/[0.05] rounded-lg animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="w-28 h-8 rounded-full bg-white/[0.06] animate-pulse motion-reduce:animate-none" />
        </header>

        <main className="max-w-7xl mx-auto w-full flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
          {/* Page Title & CTA Row Skeleton */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2.5">
                <div className="h-8 w-44 bg-white/[0.08] rounded-lg animate-pulse motion-reduce:animate-none" />
                <div className="h-4 w-72 max-w-full bg-white/[0.05] rounded animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="h-10 w-full sm:w-44 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-violet-600/20 rounded-xl animate-pulse motion-reduce:animate-none shrink-0" />
            </div>

            {/* Stats Row Skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={`stat-${i}`}
                  className={`bg-card/80 border border-white/[0.08] rounded-2xl p-4 flex items-center gap-4 ${i === 3 ? "hidden md:flex" : ""}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.07] animate-pulse motion-reduce:animate-none shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3 w-20 bg-white/[0.07] rounded animate-pulse motion-reduce:animate-none" />
                    <div className="h-6 w-12 bg-white/[0.07] rounded animate-pulse motion-reduce:animate-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Search & Filter Toolbar Skeleton */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 h-10 bg-card border border-white/[0.08] rounded-xl animate-pulse motion-reduce:animate-none" />
            <div className="flex items-center gap-2">
              <div className="w-24 h-10 bg-card border border-white/[0.08] rounded-xl animate-pulse motion-reduce:animate-none shrink-0" />
              <div className="w-24 h-10 bg-card border border-white/[0.08] rounded-xl animate-pulse motion-reduce:animate-none shrink-0" />
            </div>
          </div>

          {/* Resume Card Grid Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={`card-${i}`}
                className="rounded-2xl bg-card border border-white/[0.08] overflow-hidden flex flex-col h-[340px]"
              >
                <div className="h-32 bg-background/70 border-b border-white/[0.06] flex items-center justify-center relative">
                  <div className="w-12 h-16 bg-white/[0.07] rounded-sm animate-pulse motion-reduce:animate-none" />
                  <div className="absolute bottom-3 left-4 w-20 h-5 rounded-md bg-white/[0.07] animate-pulse motion-reduce:animate-none" />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="h-5 w-3/4 bg-white/[0.08] rounded animate-pulse motion-reduce:animate-none" />
                      <div className="h-3 w-1/2 bg-white/[0.05] rounded animate-pulse motion-reduce:animate-none" />
                    </div>
                    <div className="space-y-2.5 pt-2">
                      <div className="flex justify-between items-center">
                        <div className="h-3 w-16 bg-white/[0.07] rounded animate-pulse motion-reduce:animate-none" />
                        <div className="h-4 w-12 bg-white/[0.07] rounded-full animate-pulse motion-reduce:animate-none" />
                      </div>
                      <div className="h-1.5 w-full bg-white/[0.06] rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 grid grid-cols-2 gap-3">
                  <div className="h-10 bg-white/[0.06] rounded-xl animate-pulse motion-reduce:animate-none" />
                  <div className="h-10 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-violet-600/20 rounded-xl animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
