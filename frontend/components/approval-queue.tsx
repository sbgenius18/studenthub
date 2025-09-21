import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const approvals = [
  {
    student: "Sarah Johnson",
    type: "Portfolio Review",
    status: "Pending",
    statusColor: "bg-yellow-100 text-yellow-800",
  },
  {
    student: "Mike Chen",
    type: "Achievement Certificate",
    status: "In Review",
    statusColor: "bg-blue-100 text-blue-800",
  },
]

export function ApprovalQueue() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Approval & Validation Queue</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
            <div>Student</div>
            <div>Type</div>
            <div>Status</div>
            <div>Actions</div>
            <div></div>
          </div>
          {approvals.map((approval, index) => (
            <div key={index} className="grid grid-cols-5 gap-4 items-center py-3">
              <div className="font-medium">{approval.student}</div>
              <div className="text-muted-foreground">{approval.type}</div>
              <div>
                <Badge className={approval.statusColor}>{approval.status}</Badge>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-red-600 border-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 bg-transparent transition-all duration-200 ease-in-out"
                >
                  Reject
                </Button>
              </div>
              <div></div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
