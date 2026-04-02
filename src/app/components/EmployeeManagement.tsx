import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Plus, Edit, Trash2, Save, X, Users } from "lucide-react";
import type { Employee, Branch } from "../types";

interface EmployeeManagementProps {
  employees: Employee[];
  branches: Branch[];
  onAddEmployee: (employee: Omit<Employee, "id">) => void;
  onUpdateEmployee: (id: string, data: Partial<Employee>) => void;
  onDeleteEmployee: (id: string) => void;
}

export function EmployeeManagement({
  employees,
  branches,
  onAddEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
}: EmployeeManagementProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    empCode: "",
    branchId: "",
    role: "",
    isActive: true,
  });

  const handleStartAdd = () => {
    setFormData({
      name: "",
      empCode: "",
      branchId: "",
      role: "",
      isActive: true,
    });
    setIsAdding(true);
    setEditingId(null);
  };

  const handleStartEdit = (employee: Employee) => {
    setFormData({
      name: employee.name,
      empCode: employee.empCode,
      branchId: employee.branchId,
      role: employee.role,
      isActive: employee.isActive,
    });
    setEditingId(employee.id);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      name: "",
      empCode: "",
      branchId: "",
      role: "",
      isActive: true,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.empCode.trim() || !formData.branchId || !formData.role.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    if (isAdding) {
      // Check for duplicate employee code
      const isDuplicate = employees.some((emp) => emp.empCode === formData.empCode);
      if (isDuplicate) {
        alert("Employee code already exists. Please use a unique code.");
        return;
      }
      onAddEmployee(formData);
    } else if (editingId) {
      // Check for duplicate employee code (excluding current employee)
      const isDuplicate = employees.some(
        (emp) => emp.empCode === formData.empCode && emp.id !== editingId
      );
      if (isDuplicate) {
        alert("Employee code already exists. Please use a unique code.");
        return;
      }
      onUpdateEmployee(editingId, formData);
    }

    handleCancel();
  };

  const handleDelete = (id: string, empName: string) => {
    if (confirm(`Are you sure you want to delete employee "${empName}"?`)) {
      onDeleteEmployee(id);
    }
  };

  const getBranchName = (branchId: string) => {
    return branches.find((b) => b.id === branchId)?.name || "Unknown";
  };

  // Group employees by branch
  const employeesByBranch = branches.map((branch) => ({
    branch,
    employees: employees.filter((emp) => emp.branchId === branch.id),
  }));

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Employee Master (Token Allocation)
              </CardTitle>
              <CardDescription>Manage employees who can be assigned tokens</CardDescription>
            </div>
            {!isAdding && !editingId && (
              <Button onClick={handleStartAdd} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {/* Add/Edit Form */}
          {(isAdding || editingId) && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold mb-4">{isAdding ? "Add New Employee" : "Edit Employee"}</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Employee Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter employee name"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="empCode">Employee Code *</Label>
                  <Input
                    id="empCode"
                    value={formData.empCode}
                    onChange={(e) => setFormData({ ...formData, empCode: e.target.value })}
                    placeholder="e.g., E001, EMP123"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="branchId">Branch *</Label>
                  <Select
                    value={formData.branchId}
                    onValueChange={(value) => setFormData({ ...formData, branchId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select branch" />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map((branch) => (
                        <SelectItem key={branch.id} value={branch.id}>
                          {branch.name} ({branch.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="role">Role/Designation *</Label>
                  <Input
                    id="role"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g., Loan Officer, Manager"
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                  />
                  <Label htmlFor="isActive">Active</Label>
                </div>

                <div className="flex gap-2">
                  <Button type="submit">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            </form>
          )}

          {/* Employees List by Branch */}
          {!isAdding && !editingId && (
            <div className="space-y-4">
              {employees.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No employees found. Add your first employee!</p>
              ) : (
                employeesByBranch.map(({ branch, employees: branchEmployees }) => (
                  branchEmployees.length > 0 && (
                    <div key={branch.id}>
                      <h4 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-2">
                        {branch.name}
                        <Badge variant="outline" className="text-xs">
                          {branchEmployees.length} {branchEmployees.length === 1 ? "employee" : "employees"}
                        </Badge>
                      </h4>
                      <div className="space-y-2">
                        {branchEmployees.map((employee) => (
                          <Card key={employee.id}>
                            <CardContent className="pt-4">
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-medium">{employee.name}</span>
                                    <Badge variant="secondary" className="text-xs">
                                      {employee.empCode}
                                    </Badge>
                                    {employee.isActive ? (
                                      <Badge className="bg-green-500 text-xs">Active</Badge>
                                    ) : (
                                      <Badge variant="secondary" className="text-xs">Inactive</Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-600">{employee.role}</p>
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleStartEdit(employee)}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleDelete(employee.id, employee.name)}
                                  >
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
