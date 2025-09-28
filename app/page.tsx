"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ClipboardList, Calendar, FileText, BarChart3, Plus, Search } from "lucide-react"
import { MasterDataManagement } from "@/components/master-data-management"
import { TemplateLibrary } from "@/components/template-library"
import { AuditScheduling } from "@/components/audit-scheduling"
import { AuditExecution } from "@/components/audit-execution"
import { ReportingDashboard } from "@/components/reporting-dashboard"

export default function AuditManagerPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [audits, setAudits] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    initializeData()
  }, [])

  const initializeData = () => {
    const sampleAudits = [
      {
        id: 1,
        name: "JCI 8th Edition - Emergency Department",
        type: "Accreditation",
        status: "In Progress",
        dueDate: "2024-01-15",
        progress: 65,
        assignedTo: "Dr. Smith",
        department: "Emergency",
        priority: "High",
      },
      {
        id: 2,
        name: "NABH 6th Edition - ICU",
        type: "Accreditation",
        status: "Completed",
        dueDate: "2024-01-10",
        progress: 100,
        assignedTo: "Dr. Johnson",
        department: "ICU",
        priority: "Medium",
      },
      {
        id: 3,
        name: "Infection Control - CSSD",
        type: "Non-Accreditation",
        status: "Pending Approval",
        dueDate: "2024-01-20",
        progress: 90,
        assignedTo: "Nurse Manager",
        department: "CSSD",
        priority: "High",
      },
    ]
    setAudits(sampleAudits)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    console.log("[v0] Searching for:", query)
  }

  const handleFilter = (type) => {
    setFilterType(type)
    console.log("[v0] Filtering by:", type)
  }

  const handleNewAudit = () => {
    console.log("[v0] Creating new audit")
    alert("New Audit Creation - This would open the audit creation form")
  }

  const updateAuditStatus = (auditId, newStatus) => {
    setAudits((prev) => prev.map((audit) => (audit.id === auditId ? { ...audit, status: newStatus } : audit)))
    console.log("[v0] Updated audit", auditId, "to status:", newStatus)
  }

  const deleteAudit = (auditId) => {
    if (confirm("Are you sure you want to delete this audit?")) {
      setAudits((prev) => prev.filter((audit) => audit.id !== auditId))
      console.log("[v0] Deleted audit:", auditId)
    }
  }

  const filteredAudits = audits.filter((audit) => {
    const matchesSearch =
      audit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.department.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === "all" || audit.type.toLowerCase().includes(filterType.toLowerCase())
    return matchesSearch && matchesFilter
  })

  const dashboardStats = [
    {
      title: "Active Audits",
      value: audits.filter((a) => a.status === "In Progress").length.toString(),
      description: "Currently in progress",
      icon: ClipboardList,
      color: "text-blue-600",
    },
    {
      title: "Scheduled Audits",
      value: "8",
      description: "Upcoming this month",
      icon: Calendar,
      color: "text-green-600",
    },
    {
      title: "Pending Reports",
      value: audits.filter((a) => a.status === "Pending Approval").length.toString(),
      description: "Awaiting approval",
      icon: FileText,
      color: "text-orange-600",
    },
    {
      title: "Action Items",
      value: "23",
      description: "Open corrective actions",
      icon: BarChart3,
      color: "text-red-600",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Audit Manager</h1>
              <p className="text-muted-foreground">Comprehensive audit workflow management system</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search audits..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-8 pr-4 py-2 border rounded-md text-sm"
                />
                <Search className="h-4 w-4 absolute left-2 top-2.5 text-muted-foreground" />
              </div>
              <select
                value={filterType}
                onChange={(e) => handleFilter(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="all">All Types</option>
                <option value="accreditation">Accreditation</option>
                <option value="non-accreditation">Non-Accreditation</option>
              </select>
              <Button size="sm" onClick={handleNewAudit}>
                <Plus className="h-4 w-4 mr-2" />
                New Audit
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="master-data">Master Data</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="scheduling">Scheduling</TabsTrigger>
            <TabsTrigger value="execution">Execution</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardStats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Audits</CardTitle>
                <CardDescription>Latest audit activities and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredAudits.map((audit) => (
                    <div key={audit.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <h4 className="font-medium">{audit.name}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{audit.type}</Badge>
                          <Badge
                            variant={
                              audit.status === "Completed"
                                ? "default"
                                : audit.status === "In Progress"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {audit.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">Assigned to: {audit.assignedTo}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Due: {audit.dueDate}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-20 bg-muted rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: `${audit.progress}%` }} />
                            </div>
                            <span className="text-sm">{audit.progress}%</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateAuditStatus(audit.id, "In Progress")}
                          >
                            Edit
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => deleteAudit(audit.id)}>
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="master-data">
            <MasterDataManagement />
          </TabsContent>

          <TabsContent value="templates">
            <TemplateLibrary />
          </TabsContent>

          <TabsContent value="scheduling">
            <AuditScheduling />
          </TabsContent>

          <TabsContent value="execution">
            <AuditExecution />
          </TabsContent>

          <TabsContent value="reports">
            <ReportingDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
