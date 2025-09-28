"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Save, X } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

export function MasterDataManagement() {
  const [activeSubTab, setActiveSubTab] = useState("categories")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({})
  const [searchTerm, setSearchTerm] = useState("")

  const [categories, setCategories] = useState([
    { id: 1, name: "Accreditation", description: "Accreditation body audits", status: "Active" },
    { id: 2, name: "Regulatory", description: "Regulatory compliance audits", status: "Active" },
    { id: 3, name: "Non Accreditation", description: "Internal quality audits", status: "Active" },
  ])

  const [subCategories, setSubCategories] = useState([
    { id: 1, mainCategory: "Accreditation", subCategory: "JCI", description: "Joint Commission International" },
    {
      id: 2,
      mainCategory: "Accreditation",
      subCategory: "NABH",
      description: "National Accreditation Board for Hospitals",
    },
    { id: 3, mainCategory: "Regulatory", subCategory: "DOH", description: "Department of Health" },
    {
      id: 4,
      mainCategory: "Non Accreditation",
      subCategory: "Infection Control",
      description: "Infection prevention and control",
    },
    { id: 5, mainCategory: "Non Accreditation", subCategory: "Safety", description: "Patient and staff safety" },
  ])

  const [complianceTypes, setComplianceTypes] = useState([
    { id: 1, name: "Fully Met", color: "Green", score: 10, hasScore: true },
    { id: 2, name: "Partially Met", color: "Yellow", score: 5, hasScore: true },
    { id: 3, name: "Not Met", color: "Red", score: 0, hasScore: true },
    { id: 4, name: "Not Applicable", color: "Gray", score: 0, hasScore: false },
  ])

  const [requirements, setRequirements] = useState([
    { id: 1, name: "Policy", description: "Policy documentation required" },
    { id: 2, name: "KPI", description: "Key Performance Indicator tracking" },
    { id: 3, name: "Training", description: "Staff training documentation" },
    { id: 4, name: "Equipment", description: "Equipment maintenance records" },
  ])

  const [userRoles, setUserRoles] = useState([
    { id: 1, name: "Module Admin", description: "Full system administration", permissions: "All" },
    { id: 2, name: "Auditor", description: "Conduct audits and create reports", permissions: "Audit, Report" },
    { id: 3, name: "User", description: "View reports and action items", permissions: "View Only" },
  ])

  const [departments, setDepartments] = useState([
    { id: 1, name: "Emergency Department", code: "ED", head: "Dr. Smith" },
    { id: 2, name: "Intensive Care Unit", code: "ICU", head: "Dr. Johnson" },
    { id: 3, name: "Operating Theater", code: "OT", head: "Dr. Williams" },
    { id: 4, name: "Laboratory", code: "LAB", head: "Dr. Brown" },
  ])

  const handleAdd = (type) => {
    setEditingItem(null)
    setFormData({})
    setIsDialogOpen(true)
    console.log("[v0] Adding new", type)
  }

  const handleEdit = (item, type) => {
    setEditingItem({ ...item, type })
    setFormData(item)
    setIsDialogOpen(true)
    console.log("[v0] Editing", type, item.id)
  }

  const handleDelete = (id, type) => {
    if (confirm(`Are you sure you want to delete this ${type}?`)) {
      switch (type) {
        case "category":
          setCategories((prev) => prev.filter((item) => item.id !== id))
          break
        case "subCategory":
          setSubCategories((prev) => prev.filter((item) => item.id !== id))
          break
        case "compliance":
          setComplianceTypes((prev) => prev.filter((item) => item.id !== id))
          break
        case "requirement":
          setRequirements((prev) => prev.filter((item) => item.id !== id))
          break
        case "role":
          setUserRoles((prev) => prev.filter((item) => item.id !== id))
          break
        case "department":
          setDepartments((prev) => prev.filter((item) => item.id !== id))
          break
      }
      console.log("[v0] Deleted", type, id)
    }
  }

  const handleSave = () => {
    const requiredField = editingItem?.type === "subCategory" ? "subCategory" : "name"
    if (!formData[requiredField]) {
      alert("Please fill in required fields")
      return
    }

    const newId = Date.now()

    if (editingItem) {
      // Update existing item
      switch (editingItem.type) {
        case "category":
          setCategories((prev) =>
            prev.map((item) => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)),
          )
          break
        case "subCategory":
          setSubCategories((prev) =>
            prev.map((item) => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)),
          )
          break
        case "compliance":
          setComplianceTypes((prev) =>
            prev.map((item) => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)),
          )
          break
        case "requirement":
          setRequirements((prev) =>
            prev.map((item) => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)),
          )
          break
        case "role":
          setUserRoles((prev) =>
            prev.map((item) => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)),
          )
          break
        case "department":
          setDepartments((prev) =>
            prev.map((item) => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)),
          )
          break
      }
      console.log("[v0] Updated", editingItem.type, editingItem.id)
    } else {
      // Add new item
      const newItem = { ...formData, id: newId }
      switch (activeSubTab) {
        case "categories":
          setCategories((prev) => [...prev, { ...newItem, status: "Active" }])
          break
        case "compliance":
          setComplianceTypes((prev) => [...prev, newItem])
          break
        case "requirements":
          setRequirements((prev) => [...prev, newItem])
          break
        case "users":
          setUserRoles((prev) => [...prev, newItem])
          break
        case "departments":
          setDepartments((prev) => [...prev, newItem])
          break
      }
      console.log("[v0] Added new", activeSubTab, newId)
    }

    setIsDialogOpen(false)
    setFormData({})
    setEditingItem(null)
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleToggleStatus = (id, type) => {
    switch (type) {
      case "category":
        setCategories((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" } : item,
          ),
        )
        break
    }
    console.log("[v0] Toggled status for", type, id)
  }

  const handleBulkImport = (type) => {
    const fileInput = document.createElement("input")
    fileInput.type = "file"
    fileInput.accept = ".csv,.xlsx"
    fileInput.onchange = (e) => {
      const file = e.target.files[0]
      if (file) {
        console.log("[v0] Importing", type, "from file:", file.name)
        alert(`Import functionality for ${type} would process: ${file.name}`)
      }
    }
    fileInput.click()
  }

  const handleExport = (type) => {
    console.log("[v0] Exporting", type, "data")
    alert(`Export functionality for ${type} would download the data`)
  }

  const filteredData = (data) => {
    if (!searchTerm) return data
    return data.filter((item) =>
      Object.values(item).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase())),
    )
  }

  const renderDialog = () => {
    const isEditing = !!editingItem
    const title = isEditing ? `Edit ${editingItem?.type || activeSubTab}` : `Add New ${activeSubTab}`

    return (
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              {isEditing ? "Update the information below" : "Fill in the details for the new item"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {(activeSubTab === "categories" || editingItem?.type === "subCategory") && (
              <>
                {editingItem?.type === "subCategory" && (
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="mainCategory" className="text-right">
                      Main Category *
                    </Label>
                    <Select
                      value={formData.mainCategory || ""}
                      onValueChange={(value) => handleInputChange("mainCategory", value)}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select main category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.name}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    {editingItem?.type === "subCategory" ? "Sub Category *" : "Name *"}
                  </Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={editingItem?.type === "subCategory" ? formData.subCategory || "" : formData.name || ""}
                    onChange={(e) =>
                      handleInputChange(editingItem?.type === "subCategory" ? "subCategory" : "name", e.target.value)
                    }
                    placeholder={editingItem?.type === "subCategory" ? "Sub category name" : "Category name"}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    className="col-span-3"
                    value={formData.description || ""}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Description"
                  />
                </div>
              </>
            )}

            {(activeSubTab === "requirements" || editingItem?.type === "requirement") && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={formData.name || ""}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Requirement name"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    className="col-span-3"
                    value={formData.description || ""}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Requirement description"
                  />
                </div>
              </>
            )}

            {(activeSubTab === "users" || editingItem?.type === "role") && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Role Name *
                  </Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={formData.name || ""}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Role name"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    className="col-span-3"
                    value={formData.description || ""}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Role description"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="permissions" className="text-right">
                    Permissions
                  </Label>
                  <Select
                    value={formData.permissions || ""}
                    onValueChange={(value) => handleInputChange("permissions", value)}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select permissions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Permissions</SelectItem>
                      <SelectItem value="Audit, Report">Audit & Report</SelectItem>
                      <SelectItem value="View Only">View Only</SelectItem>
                      <SelectItem value="Admin">Admin Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {(activeSubTab === "compliance" || editingItem?.type === "compliance") && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={formData.name || ""}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Compliance type name"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="color" className="text-right">
                    Color
                  </Label>
                  <Select value={formData.color || ""} onValueChange={(value) => handleInputChange("color", value)}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Green">Green</SelectItem>
                      <SelectItem value="Yellow">Yellow</SelectItem>
                      <SelectItem value="Red">Red</SelectItem>
                      <SelectItem value="Gray">Gray</SelectItem>
                      <SelectItem value="Blue">Blue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="score" className="text-right">
                    Score
                  </Label>
                  <Input
                    id="score"
                    type="number"
                    className="col-span-3"
                    value={formData.score || ""}
                    onChange={(e) => handleInputChange("score", Number.parseInt(e.target.value))}
                    placeholder="Score value"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="hasScore" className="text-right">
                    Has Score
                  </Label>
                  <Select
                    value={formData.hasScore?.toString() || ""}
                    onValueChange={(value) => handleInputChange("hasScore", value === "true")}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Has scoring" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Yes</SelectItem>
                      <SelectItem value="false">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {(activeSubTab === "departments" || editingItem?.type === "department") && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={formData.name || ""}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Department name"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="code" className="text-right">
                    Code *
                  </Label>
                  <Input
                    id="code"
                    className="col-span-3"
                    value={formData.code || ""}
                    onChange={(e) => handleInputChange("code", e.target.value.toUpperCase())}
                    placeholder="Department code"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="head" className="text-right">
                    Head
                  </Label>
                  <Input
                    id="head"
                    className="col-span-3"
                    value={formData.head || ""}
                    onChange={(e) => handleInputChange("head", e.target.value)}
                    placeholder="Department head"
                  />
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              {isEditing ? "Update" : "Save"}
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
          <h2 className="text-2xl font-bold">Master Data Management</h2>
          <p className="text-muted-foreground">Configure system master data and settings</p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64"
          />
          <Button variant="outline" onClick={() => handleBulkImport(activeSubTab)}>
            Import
          </Button>
          <Button variant="outline" onClick={() => handleExport(activeSubTab)}>
            Export
          </Button>
        </div>
      </div>

      <Tabs value={activeSubTab} onValueChange={setActiveSubTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="users">User Roles</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Main Categories</CardTitle>
                  <CardDescription>Manage audit categories and sub-categories</CardDescription>
                </div>
                <Button onClick={() => handleAdd("category")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData(categories).map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell>{category.description}</TableCell>
                      <TableCell>
                        <Badge
                          variant={category.status === "Active" ? "default" : "secondary"}
                          className="cursor-pointer"
                          onClick={() => handleToggleStatus(category.id, "category")}
                        >
                          {category.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(category, "category")}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(category.id, "category")}>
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

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Sub Categories</CardTitle>
                  <CardDescription>Manage sub-categories within main categories</CardDescription>
                </div>
                <Button onClick={() => handleAdd("subCategory")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Sub Category
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Main Category</TableHead>
                    <TableHead>Sub Category</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subCategories.map((subCat) => (
                    <TableRow key={subCat.id}>
                      <TableCell>
                        <Badge variant="outline">{subCat.mainCategory}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{subCat.subCategory}</TableCell>
                      <TableCell>{subCat.description}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(subCat, "subCategory")}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(subCat.id, "subCategory")}>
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

        <TabsContent value="compliance" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Compliance Types</CardTitle>
                  <CardDescription>Configure compliance scoring and color coding</CardDescription>
                </div>
                <Button onClick={() => handleAdd("compliance")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Compliance Type
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Compliance</TableHead>
                    <TableHead>Color</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Has Score</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData(complianceTypes).map((compliance) => (
                    <TableRow key={compliance.id}>
                      <TableCell className="font-medium">{compliance.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded-full border"
                            style={{ backgroundColor: compliance.color.toLowerCase() }}
                          />
                          {compliance.color}
                        </div>
                      </TableCell>
                      <TableCell>{compliance.score}</TableCell>
                      <TableCell>
                        <Badge variant={compliance.hasScore ? "default" : "secondary"}>
                          {compliance.hasScore ? "Yes" : "No"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(compliance, "compliance")}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(compliance.id, "compliance")}>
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

        <TabsContent value="requirements" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Requirements</CardTitle>
                  <CardDescription>Manage audit requirements and documentation types</CardDescription>
                </div>
                <Button onClick={() => handleAdd("requirement")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Requirement
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requirements.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">{req.name}</TableCell>
                      <TableCell>{req.description}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(req, "requirement")}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(req.id, "requirement")}>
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

        <TabsContent value="departments" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Departments</CardTitle>
                  <CardDescription>Manage hospital departments and specialties</CardDescription>
                </div>
                <Button onClick={() => handleAdd("department")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Department
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Code</TableHead>
                    <TableHead>Department Head</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData(departments).map((dept) => (
                    <TableRow key={dept.id}>
                      <TableCell className="font-medium">{dept.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{dept.code}</Badge>
                      </TableCell>
                      <TableCell>{dept.head}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(dept, "department")}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(dept.id, "department")}>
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

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Roles</CardTitle>
                  <CardDescription>Manage user roles and permissions</CardDescription>
                </div>
                <Button onClick={() => handleAdd("role")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Role
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userRoles.map((role) => (
                    <TableRow key={role.id}>
                      <TableCell className="font-medium">{role.name}</TableCell>
                      <TableCell>{role.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{role.permissions}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(role, "role")}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(role.id, "role")}>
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

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
              <CardDescription>Configure global system settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input id="org-name" placeholder="Enter organization name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="default-lang">Default Language</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">Arabic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc">UTC</SelectItem>
                      <SelectItem value="gst">GST</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date-format">Date Format</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select date format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end">
                <Button>Save Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {renderDialog()}
    </div>
  )
}
