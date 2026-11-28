"use client";

import { DashboardSidebar } from "@/components/navigation/DashboardSidebar";
import { ProfilePanel } from "@/components/profile/ProfilePanel";

export default function ProfilePage() {
  return (
    <DashboardSidebar activeTab="profile">
      <main className="flex-1 w-full p-4 sm:p-6 lg:p-8">
        <ProfilePanel />
      </main>
    </DashboardSidebar>
  );
}
