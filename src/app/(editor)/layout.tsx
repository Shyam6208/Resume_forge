import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Resume Editor — ResumeForge",
  description: "Build and customize your professional resume with real-time preview.",
};

export default function EditorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#06090F] text-[#F8FAFC] flex flex-col font-sans antialiased overflow-hidden">
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "10px",
            background: "#0F1624",
            color: "#F8FAFC",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          },
        }}
      />
    </div>
  );
}
