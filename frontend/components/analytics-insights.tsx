import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, PieChart, TrendingUp } from "lucide-react"

const charts = [
  {
    title: "Approvals Chart",
    icon: BarChart3,
  },
  {
    title: "Achievements Distribution",
    icon: PieChart,
  },
  {
    title: "Cost Savings Trend",
    icon: TrendingUp,
  },
]

export function AnalyticsInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Analytics & Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charts.map((chart, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-8 bg-muted/30 rounded-lg">
              <chart.icon className="w-12 h-12 text-muted-foreground mb-3" />
              <p className="text-sm font-medium text-center">{chart.title}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
