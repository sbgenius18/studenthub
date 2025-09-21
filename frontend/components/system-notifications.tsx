import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, CheckCircle, Info, AlertTriangle } from "lucide-react"

const notifications = [
  {
    title: "New module added: Digital Portfolio",
    time: "2 hours ago",
    type: "success",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "API integration successful: Learning Management System",
    time: "5 hours ago",
    type: "info",
    icon: Info,
    color: "text-blue-600",
  },
  {
    title: "Server maintenance scheduled for tonight",
    time: "1 day ago",
    type: "warning",
    icon: AlertTriangle,
    color: "text-yellow-600",
  },
]

export function SystemNotifications() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5" />
          System Notifications
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {notifications.map((notification, index) => (
          <div key={index} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
            <notification.icon className={`w-5 h-5 mt-0.5 ${notification.color}`} />
            <div className="flex-1">
              <h4 className="font-medium text-sm">{notification.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{notification.time}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-primary"></div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
