"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit, Eye, Trash2, Download, Upload, Save, X, Copy } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function TemplateLibrary() {
  const [activeTab, setActiveTab] = useState("list")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState(null)
  const [formData, setFormData] = useState({})
  const [searchTerm, setSearchTerm] = useState("")

  const [templates, setTemplates] = useState([
    {
      id: 1,
      category: "Accreditation",
      mainCategory: "JCI",
      subCategory: "Hospital",
      templateName: "JCI 8th Edition",
      version: "8.0",
      status: "Active",
      chapters: 12,
      standards: 156,
      elements: 423,
      description: "Joint Commission International 8th Edition Hospital Standards",
      complianceType: "accreditation",
    },
    {
      id: 2,
      category: "Accreditation",
      mainCategory: "NABH",
      subCategory: "Hospital",
      templateName: "NABH 6th Edition",
      version: "6.0",
      status: "Active",
      chapters: 10,
      standards: 134,
      elements: 387,
      description: "National Accreditation Board for Hospitals 6th Edition",
      complianceType: "accreditation",
    },
    {
      id: 3,
      category: "Regulatory",
      mainCategory: "DOH",
      subCategory: "Hospital",
      templateName: "DOH Hospital Ranking Audit",
      version: "2024",
      status: "Active",
      chapters: 8,
      standards: 98,
      elements: 245,
      description: "Department of Health Hospital Ranking Audit 2024",
      complianceType: "yes-no",
    },
    {
      id: 4,
      category: "Non Accreditation",
      mainCategory: "Infection Control",
      subCategory: "CSSD",
      templateName: "CSSD Disinfection",
      version: "1.0",
      status: "Draft",
      chapters: 5,
      standards: 34,
      elements: 89,
      description: "Central Sterile Supply Department Disinfection Checklist",
      complianceType: "yes-no",
    },
  ])

  const handleAdd = () => {
    setEditingTemplate(null)
    setFormData({})
    setIsDialogOpen(true)
    console.log("[v0] Adding new template")
  }

  const handleEdit = (template) => {
    setEditingTemplate(template)
    setFormData(template)
    setIsDialogOpen(true)
    console.log("[v0] Editing template", template.id)
  }

  const handleView = (template) => {
    console.log("[v0] Viewing template", template.id)
    alert(`Viewing template: ${template.templateName}\n\nThis would open the template builder/viewer interface.`)
  }

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this template?")) {
      setTemplates((prev) => prev.filter((template) => template.id !== id))
      console.log("[v0] Deleted template", id)
    }
  }

  const handleDuplicate = (template) => {
    const newTemplate = {
      ...template,
      id: Date.now(),
      templateName: `${template.templateName} (Copy)`,
      version: "1.0",
      status: "Draft",
    }
    setTemplates((prev) => [...prev, newTemplate])
    console.log("[v0] Duplicated template", template.id)
  }

  const handleSave = () => {
    if (!formData.templateName || !formData.category) {
      alert("Please fill in required fields")
      return
    }

    if (editingTemplate) {
      // Update existing template
      setTemplates((prev) =>
        prev.map((template) =>
          template.id === editingTemplate.id ? { ...formData, id: editingTemplate.id } : template,
        ),
      )
      console.log("[v0] Updated template", editingTemplate.id)
    } else {
      // Add new template
      const newTemplate = {
        ...formData,
        id: Date.now(),
        chapters: 0,
        standards: 0,
        elements: 0,
        status: "Draft",
      }
      setTemplates((prev) => [...prev, newTemplate])
      console.log("[v0] Added new template")
    }

    setIsDialogOpen(false)
    setFormData({})
    setEditingTemplate(null)
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleToggleStatus = (id) => {
    setTemplates((prev) =>
      prev.map((template) =>
        template.id === id ? { ...template, status: template.status === "Active" ? "Inactive" : "Active" } : template,
      ),
    )
    console.log("[v0] Toggled template status", id)
  }

  const filteredTemplates = templates.filter(
    (template) =>
      !searchTerm ||
      Object.values(template).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const renderDialog = () => {
    const isEditing = !!editingTemplate
    const title = isEditing ? "Edit Template" : "Create New Template"

    return (
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              {isEditing ? "Update template information" : "Create a new audit template"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="templateType">Template Type *</Label>
                <Select value={formData.category || ""} onValueChange={(value) => handleInputChange("category", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select template type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Accreditation">Accreditation</SelectItem>
                    <SelectItem value="Regulatory">Regulatory</SelectItem>
                    <SelectItem value="Non Accreditation">Non-Accreditation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mainCategory">Main Category *</Label>
                <Select
                  value={formData.mainCategory || ""}
                  onValueChange={(value) => handleInputChange("mainCategory", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select main category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JCI">JCI</SelectItem>
                    <SelectItem value="NABH">NABH</SelectItem>
                    <SelectItem value="DOH">DOH</SelectItem>
                    <SelectItem value="Infection Control">Infection Control</SelectItem>
                    <SelectItem value="Safety">Safety</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subCategory">Sub Category</Label>
                <Input
                  id="subCategory"
                  value={formData.subCategory || ""}
                  onChange={(e) => handleInputChange("subCategory", e.target.value)}
                  placeholder="Enter sub category"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="version">Version *</Label>
                <Input
                  id="version"
                  value={formData.version || ""}
                  onChange={(e) => handleInputChange("version", e.target.value)}
                  placeholder="e.g., 1.0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="templateName">Template Name *</Label>
              <Input
                id="templateName"
                value={formData.templateName || ""}
                onChange={(e) => handleInputChange("templateName", e.target.value)}
                placeholder="Enter template name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ""}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Enter template description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="complianceType">Compliance Type</Label>
              <Select
                value={formData.complianceType || ""}
                onValueChange={(value) => handleInputChange("complianceType", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select compliance type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="accreditation">Accreditation (Fully Met, Partially Met, Not Met, N/A)</SelectItem>
                  <SelectItem value="yes-no">Yes/No (Yes, No, N/A)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.complianceType && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Compliance Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  {formData.complianceType === "accreditation" ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Fully Met</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                          <span className="text-sm">10 points</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Partially Met</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm">5 points</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Not Met</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                          <span className="text-sm">0 points</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Not Applicable</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                          <span className="text-sm">No score</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Yes</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                          <span className="text-sm">10 points</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>No</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                          <span className="text-sm">0 points</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Not Applicable</span>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                          <span className="text-sm">No score</span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              {isEditing ? "Update" : "Create"} Template
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Template Library</h2>
          <p className="text-muted-foreground">Manage audit templates and checklists</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => console.log("[v0] Importing templates")}>
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" onClick={() => console.log("[v0] Exporting templates")}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="list">Template List</TabsTrigger>
          <TabsTrigger value="create">Create Template</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Available Templates</CardTitle>
                  <CardDescription>Browse and manage audit templates</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search templates..."
                    className="w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button onClick={handleAdd}>
                    <Plus className="h-4 w-4 mr-2" />
                    New Template
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Template Name</TableHead>
                    <TableHead>Version</TableHead>
                    <TableHead>Structure</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTemplates.map((template) => (
                    <TableRow key={template.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="outline">{template.category}</Badge>
                          <div className="text-sm text-muted-foreground">
                            {template.mainCategory} - {template.subCategory}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{template.templateName}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{template.version}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm space-y-1">
                          <div>{template.chapters} Chapters</div>
                          <div>{template.standards} Standards</div>
                          <div>{template.elements} Elements</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={template.status === "Active" ? "default" : "secondary"}
                          className="cursor-pointer"
                          onClick={() => handleToggleStatus(template.id)}
                        >
                          {template.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleView(template)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleEdit(template)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDuplicate(template)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(template.id)}>
                            <Trash2 className="h-4 w-4" />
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

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quick Template Creation</CardTitle>
              <CardDescription>
                Use this tab for quick template setup, or use the "New Template" button for full creation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Click "New Template" button above to create a comprehensive template with full configuration options.
                </p>
                <Button onClick={handleAdd} size="lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {renderDialog()}
    </div>
  )
}
