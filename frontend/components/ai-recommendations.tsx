import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bot, AlertCircle, Users, Zap } from "lucide-react"

const recommendations = [
  {
    title: "Urgent Action Required",
    description: "3 students require urgent validation for graduation eligibility",
    priority: "high",
    icon: AlertCircle,
    color: "text-red-600",
  },
  {
    title: "Faculty Engagement Alert",
    description: "Faculty engagement dropped 12% this quarter",
    priority: "medium",
    icon: Users,
    color: "text-yellow-600",
  },
  {
    title: "Automation Opportunity",
    description: "Automate repetitive approval workflow for faster turnaround",
    priority: "low",
    icon: Zap,
    color: "text-blue-600",
  },
]

export function AIRecommendations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          AI-Powered Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((rec, index) => (
          <div key={index} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
            <rec.icon className={`w-5 h-5 mt-0.5 ${rec.color}`} />
            <div className="flex-1">
              <h4 className="font-medium text-sm">{rec.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
            </div>
            <Badge
              variant={rec.priority === "high" ? "destructive" : rec.priority === "medium" ? "default" : "secondary"}
            >
              {rec.priority}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
