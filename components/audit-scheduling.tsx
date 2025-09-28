"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, CalendarIcon, Users, Edit } from "lucide-react"

export function AuditScheduling() {
  const [activeTab, setActiveTab] = useState("scheduled")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  const scheduledAudits = [
    {
      id: 1,
      name: "JCI 8th Edition - Emergency Department",
      template: "JCI 8th Edition",
      type: "Accreditation",
      startDate: "2024-01-15",
      endDate: "2024-01-17",
      reportDeadline: "2024-01-24",
      teamLead: "Dr. Smith",
      members: ["Dr. Johnson", "Nurse Manager"],
      departments: ["Emergency Department"],
      status: "Scheduled",
      frequency: "Annual",
    },
    {
      id: 2,
      name: "NABH 6th Edition - ICU",
      template: "NABH 6th Edition",
      type: "Accreditation",
      startDate: "2024-01-20",
      endDate: "2024-01-22",
      reportDeadline: "2024-01-29",
      teamLead: "Dr. Williams",
      members: ["Dr. Brown", "Quality Manager"],
      departments: ["Intensive Care Unit"],
      status: "Scheduled",
      frequency: "Annual",
    },
  ]

  const myAudits = [
    {
      id: 3,
      name: "Infection Control - CSSD",
      template: "CSSD Disinfection",
      type: "Non-Accreditation",
      startDate: "2024-01-18",
      endDate: "2024-01-18",
      reportDeadline: "2024-01-25",
      assignedChapters: ["Sterilization Process", "Quality Control"],
      status: "In Progress",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Audit Scheduling</h2>
          <p className="text-muted-foreground">Schedule and manage audit activities</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Schedule New Audit
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="scheduled">Scheduled Audits</TabsTrigger>
          <TabsTrigger value="my-audits">My Audits</TabsTrigger>
          <TabsTrigger value="drafts">Drafts</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Audits</CardTitle>
              <CardDescription>All scheduled audit activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Name</TableHead>
                    <TableHead>Template</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduledAudits.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{audit.name}</div>
                          <div className="text-sm text-muted-foreground">{audit.departments.join(", ")}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="outline">{audit.type}</Badge>
                          <div className="text-sm">{audit.template}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">
                            <CalendarIcon className="h-4 w-4 inline mr-1" />
                            {audit.startDate} - {audit.endDate}
                          </div>
                          <div className="text-sm text-muted-foreground">Report due: {audit.reportDeadline}</div>
                          <Badge variant="secondary" className="text-xs">
                            {audit.frequency}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm font-medium">
                            <Users className="h-4 w-4 inline mr-1" />
                            {audit.teamLead}
                          </div>
                          <div className="text-sm text-muted-foreground">+{audit.members.length} members</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">{audit.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm">Start Audit</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="my-audits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Assigned Audits</CardTitle>
              <CardDescription>Audits assigned to you</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Name</TableHead>
                    <TableHead>Template</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Assigned Chapters</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myAudits.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell className="font-medium">{audit.name}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="outline">{audit.type}</Badge>
                          <div className="text-sm">{audit.template}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">
                            <CalendarIcon className="h-4 w-4 inline mr-1" />
                            {audit.startDate} - {audit.endDate}
                          </div>
                          <div className="text-sm text-muted-foreground">Report due: {audit.reportDeadline}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {audit.assignedChapters?.map((chapter, index) => (
                            <Badge key={index} variant="secondary" className="text-xs mr-1">
                              {chapter}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{audit.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm">Continue Audit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Schedule New Audit</CardTitle>
                <CardDescription>Create a new audit schedule</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="audit-name">Audit Name</Label>
                    <Input id="audit-name" placeholder="Enter audit name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-type">Template Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select template type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accreditation">Accreditation</SelectItem>
                        <SelectItem value="non-accreditation">Non-Accreditation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template">Template</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="jci-8">JCI 8th Edition</SelectItem>
                        <SelectItem value="nabh-6">NABH 6th Edition</SelectItem>
                        <SelectItem value="doh-2024">DOH Hospital Ranking</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="one-time">One Time</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Audit Start Date</Label>
                    <Input id="start-date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">Audit End Date</Label>
                    <Input id="end-date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="report-deadline">Report Deadline</Label>
                    <Input id="report-deadline" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="team-lead">Team Lead</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select team lead" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                        <SelectItem value="dr-johnson">Dr. Johnson</SelectItem>
                        <SelectItem value="dr-williams">Dr. Williams</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="departments">Applicable Departments</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="ed">Emergency Department</SelectItem>
                      <SelectItem value="icu">Intensive Care Unit</SelectItem>
                      <SelectItem value="ot">Operating Theater</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scope">Scope of Audit</Label>
                  <Textarea id="scope" placeholder="Describe the audit scope and objectives" />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline">Save as Draft</Button>
                  <Button>Schedule Audit</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
