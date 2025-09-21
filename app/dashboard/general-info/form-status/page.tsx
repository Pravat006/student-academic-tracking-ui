import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileCheck, Search, Calendar, User, CheckCircle, XCircle, Clock, Download, Eye } from "lucide-react"

const formSubmissions = [
  {
    id: "FORM-2024-001",
    formType: "Course Registration",
    title: "Spring 2025 Course Registration",
    status: "approved",
    submittedDate: "2024-11-15",
    processedDate: "2024-11-18",
    submittedBy: "Alex Johnson",
    approvedBy: "Dr. Sarah Mitchell",
    comments: "All course prerequisites met. Registration approved for 5 courses.",
    downloadUrl: "#",
  },
  {
    id: "FORM-2024-002",
    formType: "Leave Application",
    title: "Medical Leave Request",
    status: "pending",
    submittedDate: "2024-11-28",
    processedDate: null,
    submittedBy: "Alex Johnson",
    approvedBy: null,
    comments: "Under review by academic committee. Medical documentation received.",
    downloadUrl: "#",
  },
  {
    id: "FORM-2024-003",
    formType: "Grade Appeal",
    title: "CS401 Final Grade Appeal",
    status: "rejected",
    submittedDate: "2024-11-20",
    processedDate: "2024-11-25",
    submittedBy: "Alex Johnson",
    approvedBy: "Academic Committee",
    comments: "After review, original grade stands. All calculations verified as correct.",
    downloadUrl: "#",
  },
  {
    id: "FORM-2024-004",
    formType: "Transcript Request",
    title: "Official Transcript Request",
    status: "approved",
    submittedDate: "2024-11-10",
    processedDate: "2024-11-12",
    submittedBy: "Alex Johnson",
    approvedBy: "Registrar Office",
    comments: "Official transcript processed and sent to requested institution.",
    downloadUrl: "#",
  },
  {
    id: "FORM-2024-005",
    formType: "Scholarship Application",
    title: "Merit Scholarship Application",
    status: "pending",
    submittedDate: "2024-12-01",
    processedDate: null,
    submittedBy: "Alex Johnson",
    approvedBy: null,
    comments: "Application received. Review process will begin after December 15th.",
    downloadUrl: "#",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "default"
    case "rejected":
      return "destructive"
    case "pending":
      return "secondary"
    default:
      return "outline"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "approved":
      return CheckCircle
    case "rejected":
      return XCircle
    case "pending":
      return Clock
    default:
      return Clock
  }
}

export default function FormStatusPage() {
  const approvedForms = formSubmissions.filter((form) => form.status === "approved").length
  const pendingForms = formSubmissions.filter((form) => form.status === "pending").length
  const rejectedForms = formSubmissions.filter((form) => form.status === "rejected").length

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Form Approval Status</h1>
            <p className="text-muted-foreground">Track the status of your submitted forms and applications</p>
          </div>

          {/* Search and Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search Forms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Input placeholder="Search by form type, ID, or title..." />
                  </div>
                  <Button>Search</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Form Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total</span>
                    <Badge variant="outline">{formSubmissions.length}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Approved</span>
                    <Badge variant="default">{approvedForms}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <Badge variant="secondary">{pendingForms}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Rejected</span>
                    <Badge variant="destructive">{rejectedForms}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button className="w-full" size="sm">
                    Submit New Form
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" size="sm">
                    Download All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form Submissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Your Form Submissions
              </CardTitle>
              <CardDescription>Complete history of your submitted forms and their current status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {formSubmissions.map((form) => {
                  const StatusIcon = getStatusIcon(form.status)
                  return (
                    <div key={form.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-lg">{form.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {form.formType} • ID: {form.id}
                          </p>
                        </div>
                        <Badge variant={getStatusColor(form.status) as any} className="flex items-center gap-1">
                          <StatusIcon className="h-3 w-3" />
                          {form.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Submitted: {new Date(form.submittedDate).toLocaleDateString()}
                          </p>
                          {form.processedDate && (
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Processed: {new Date(form.processedDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <User className="h-3 w-3" />
                            Submitted by: {form.submittedBy}
                          </p>
                          {form.approvedBy && (
                            <p className="text-sm text-muted-foreground">Processed by: {form.approvedBy}</p>
                          )}
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-medium mb-1">Comments:</p>
                        <p className="text-sm text-muted-foreground">{form.comments}</p>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <a href={form.downloadUrl} download>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </a>
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Processing Timeline */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Processing Information</CardTitle>
              <CardDescription>Typical processing times for different form types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Course Registration</h4>
                  <p className="text-sm text-muted-foreground">1-3 business days</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Leave Applications</h4>
                  <p className="text-sm text-muted-foreground">5-7 business days</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Grade Appeals</h4>
                  <p className="text-sm text-muted-foreground">10-14 business days</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Transcript Requests</h4>
                  <p className="text-sm text-muted-foreground">2-3 business days</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Scholarship Applications</h4>
                  <p className="text-sm text-muted-foreground">4-6 weeks</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Other Forms</h4>
                  <p className="text-sm text-muted-foreground">3-5 business days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
