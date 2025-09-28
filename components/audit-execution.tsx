"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Play, Pause, CheckCircle, AlertCircle, QrCode, Users } from "lucide-react"

export function AuditExecution() {
  const [activeTab, setActiveTab] = useState("pending")

  const pendingAudits = [
    {
      id: 1,
      name: "JCI 8th Edition - Emergency Department",
      template: "JCI 8th Edition",
      type: "Accreditation",
      startDate: "2024-01-15",
      endDate: "2024-01-17",
      progress: 0,
      status: "Not Started",
      assignedTo: "Dr. Smith",
      chapters: 12,
    },
    {
      id: 2,
      name: "NABH 6th Edition - ICU",
      template: "NABH 6th Edition",
      type: "Accreditation",
      startDate: "2024-01-20",
      endDate: "2024-01-22",
      progress: 35,
      status: "In Progress",
      assignedTo: "Dr. Williams",
      chapters: 10,
    },
  ]

  const inProgressAudits = [
    {
      id: 3,
      name: "Infection Control - CSSD",
      template: "CSSD Disinfection",
      type: "Non-Accreditation",
      startDate: "2024-01-18",
      progress: 65,
      status: "In Progress",
      assignedTo: "You",
      completedSections: 4,
      totalSections: 6,
      lastActivity: "2 hours ago",
    },
  ]

  const pendingApproval = [
    {
      id: 4,
      name: "DOH Hospital Ranking - Laboratory",
      template: "DOH Hospital Ranking",
      type: "Regulatory",
      completedDate: "2024-01-12",
      submittedBy: "Dr. Brown",
      score: 85,
      status: "Pending Review",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Audit Execution</h2>
          <p className="text-muted-foreground">Perform and manage audit activities</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <QrCode className="h-4 w-4 mr-2" />
            Scan QR Code
          </Button>
          <Button>
            <Play className="h-4 w-4 mr-2" />
            New Audit
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="pending-approval">Pending Approval</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Audits</CardTitle>
              <CardDescription>Audits ready to be started</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Details</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Assignment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingAudits.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{audit.name}</div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{audit.type}</Badge>
                            <span className="text-sm text-muted-foreground">{audit.template}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">
                            {audit.startDate} - {audit.endDate}
                          </div>
                          <div className="text-sm text-muted-foreground">{audit.chapters} chapters</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span className="text-sm">{audit.assignedTo}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <Badge variant={audit.status === "Not Started" ? "secondary" : "default"}>
                            {audit.status}
                          </Badge>
                          <div className="w-full">
                            <Progress value={audit.progress} className="h-2" />
                            <span className="text-xs text-muted-foreground">{audit.progress}%</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm">
                            <Play className="h-4 w-4 mr-2" />
                            Start
                          </Button>
                          <Button variant="outline" size="sm">
                            Reassign
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>In Progress Audits</CardTitle>
              <CardDescription>Currently active audit sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Details</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Last Activity</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inProgressAudits.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{audit.name}</div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{audit.type}</Badge>
                            <span className="text-sm text-muted-foreground">{audit.template}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">
                              {audit.completedSections}/{audit.totalSections} sections
                            </span>
                            <span className="text-sm font-medium">{audit.progress}%</span>
                          </div>
                          <Progress value={audit.progress} className="h-2" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground">{audit.lastActivity}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm">Continue</Button>
                          <Button variant="outline" size="sm">
                            <Pause className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending-approval" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Approval</CardTitle>
              <CardDescription>Completed audits awaiting team leader review</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Details</TableHead>
                    <TableHead>Completion</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingApproval.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{audit.name}</div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{audit.type}</Badge>
                            <span className="text-sm text-muted-foreground">by {audit.submittedBy}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">Completed: {audit.completedDate}</div>
                          <Badge variant="secondary">{audit.status}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="text-lg font-bold">{audit.score}%</div>
                          {audit.score >= 80 ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-orange-600" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm">Review</Button>
                          <Button variant="outline" size="sm">
                            Approve
                          </Button>
                          <Button variant="outline" size="sm">
                            Reject
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
