import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account — ResumeForge",
  description: "Sign in or create your ResumeForge account to build ATS-ready resumes.",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#06090F] p-4 relative overflow-hidden selection:bg-sky-500/30 selection:text-sky-100">
      {/* Restrained studio obsidian-sky glow */}
      <div className="pointer-events-none absolute top-[-18%] left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full bg-sky-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] w-[420px] h-[320px] rounded-full bg-blue-600/[0.06] blur-[110px]" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      <div className="relative z-10 w-full max-w-md">{children}</div>
    </div>
  );
}
