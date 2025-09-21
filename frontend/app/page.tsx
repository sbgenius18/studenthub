import { AdminSidebar } from "@/components/admin-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsCards } from "@/components/stats-cards"
import { ApprovalQueue } from "@/components/approval-queue"
import { AccreditationCompliance } from "@/components/accreditation-compliance"
import { AnalyticsInsights } from "@/components/analytics-insights"
import { AIRecommendations } from "@/components/ai-recommendations"
import { SystemNotifications } from "@/components/system-notifications"

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 p-6 space-y-6">
          <StatsCards />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <ApprovalQueue />
              <AnalyticsInsights />
            </div>
            <div className="space-y-6">
              <AccreditationCompliance />
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AIRecommendations />
            <SystemNotifications />
          </div>
        </main>
      </div>
    </div>
  )
}
