import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CheckCircle,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
} from "lucide-react"

const sidebarItems = [
  {
    title: "Dashboard",
    subtitle: "Overview",
    icon: LayoutDashboard,
    active: true,
  },
  {
    title: "Student Records",
    icon: Users,
    active: false,
  },
  {
    title: "Faculty Records",
    icon: GraduationCap,
    active: false,
  },
  {
    title: "Approvals & Validation",
    icon: CheckCircle,
    active: false,
  },
  {
    title: "Accreditation Reports",
    icon: FileText,
    active: false,
  },
  {
    title: "Analytics & Insights",
    icon: BarChart3,
    active: false,
  },
  {
    title: "System Settings",
    icon: Settings,
    active: false,
  },
]

export function AdminSidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-sidebar-foreground">Hub</h1>
            <p className="text-sm text-sidebar-foreground/70">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="px-3 space-y-1">
        {sidebarItems.map((item, index) => (
          <div key={index}>
            <button
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer",
                item.active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50",
              )}
            >
              <item.icon className="w-5 h-5" />
              <div className="flex-1">
                <div className="font-medium">{item.title}</div>
                {item.subtitle && <div className="text-sm text-sidebar-foreground/70">{item.subtitle}</div>}
              </div>
            </button>
          </div>
        ))}
      </nav>
    </div>
  )
}
