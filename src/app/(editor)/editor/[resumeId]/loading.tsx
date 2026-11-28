export default function EditorLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Topbar Skeleton */}
      <div className="h-14 border-b border-white/[0.08] bg-background/90 px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 bg-white/[0.08] rounded-lg animate-pulse motion-reduce:animate-none" />
          <div className="h-5 w-44 bg-white/[0.08] rounded animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-24 bg-white/[0.06] rounded-xl animate-pulse motion-reduce:animate-none" />
          <div className="h-8 w-28 bg-gradient-to-r from-cyan-500/25 via-blue-600/25 to-violet-600/25 rounded-xl animate-pulse motion-reduce:animate-none" />
        </div>
      </div>

      {/* Editor Split Columns Skeleton */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
        {/* Left Form Panel Skeleton */}
        <div className="p-6 border-r border-white/[0.08] space-y-6 animate-pulse motion-reduce:animate-none">
          <div className="h-10 w-full bg-card border border-white/[0.08] rounded-xl" />
          <div className="space-y-4">
            <div className="h-6 w-36 bg-white/[0.08] rounded" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-10 bg-card border border-white/[0.08] rounded-xl" />
              <div className="h-10 bg-card border border-white/[0.08] rounded-xl" />
            </div>
            <div className="h-24 bg-card border border-white/[0.08] rounded-xl" />
          </div>
          <div className="space-y-4 pt-4">
            <div className="h-6 w-48 bg-white/[0.08] rounded" />
            <div className="h-32 bg-card border border-white/[0.08] rounded-xl" />
          </div>
        </div>

        {/* Right Preview Panel Skeleton */}
        <div className="hidden lg:flex p-6 bg-card/30 items-center justify-center animate-pulse motion-reduce:animate-none min-w-0">
          <div className="w-full max-w-[500px] aspect-[1/1.414] max-h-[700px] bg-card border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="h-12 w-1/2 bg-white/[0.08] rounded mx-auto" />
            <div className="h-4 w-1/3 bg-white/[0.05] rounded mx-auto" />
            <div className="h-0.5 w-full bg-white/[0.07]" />
            <div className="space-y-3">
              <div className="h-4 w-full bg-white/[0.07] rounded" />
              <div className="h-4 w-5/6 bg-white/[0.07] rounded" />
              <div className="h-4 w-3/4 bg-white/[0.05] rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
