import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Download } from "lucide-react"

const reports = ["Accreditation Report PDF", "Portfolio Summary", "Validation Logs"]

export function AccreditationCompliance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Accreditation & Compliance</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          {reports.map((report, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium">{report}</span>
              <Button size="sm" variant="ghost" className="cursor-pointer">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Completion Progress</span>
            <span className="text-sm text-muted-foreground">87%</span>
          </div>
          <Progress value={87} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}
