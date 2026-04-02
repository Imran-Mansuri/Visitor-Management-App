import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Shield, LogOut, Database, Users as UsersIcon, ShieldCheck, Briefcase } from "lucide-react";
import { UserManagement } from "./UserManagement";
import { VisitPurposeManagement } from "./VisitPurposeManagement";
import { RoleManagement } from "./RoleManagement";
import { EmployeeManagement } from "./EmployeeManagement";
import type { User, SystemUser, VisitPurpose, Role, RoleRight, Employee } from "../types";
import { 
  employees as initialEmployees, 
  systemUsers as initialSystemUsers, 
  visitPurposes as initialVisitPurposes,
  roles as initialRoles,
  roleRights as initialRoleRights,
  branches
} from "../data/mockData";

interface CentralAdminPortalProps {
  user: User;
  onLogout: () => void;
}

export function CentralAdminPortal({ user, onLogout }: CentralAdminPortalProps) {
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>(initialSystemUsers);
  const [visitPurposes, setVisitPurposes] = useState<VisitPurpose[]>(initialVisitPurposes);
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [roleRights, setRoleRights] = useState<RoleRight[]>(initialRoleRights);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);

  // User Management functions
  const handleAddUser = (newUser: Omit<SystemUser, "id">) => {
    const user: SystemUser = {
      ...newUser,
      id: `USER${Date.now()}`,
    };
    setSystemUsers((prev) => [...prev, user]);
    alert("User created successfully!");
  };

  const handleUpdateUser = (id: string, updatedData: Partial<SystemUser>) => {
    setSystemUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...updatedData } : user))
    );
    alert("User updated successfully!");
  };

  const handleDeleteUser = (id: string) => {
    setSystemUsers((prev) => prev.filter((user) => user.id !== id));
    alert("User deleted successfully!");
  };

  // Visit Purpose Management functions
  const handleAddVisitPurpose = (newPurpose: Omit<VisitPurpose, "id">) => {
    const purpose: VisitPurpose = {
      ...newPurpose,
      id: `VP${Date.now()}`,
    };
    setVisitPurposes((prev) => [...prev, purpose]);
    alert("Visit purpose created successfully!");
  };

  const handleUpdateVisitPurpose = (id: string, updatedData: Partial<VisitPurpose>) => {
    setVisitPurposes((prev) =>
      prev.map((vp) => (vp.id === id ? { ...vp, ...updatedData } : vp))
    );
    alert("Visit purpose updated successfully!");
  };

  const handleDeleteVisitPurpose = (id: string) => {
    setVisitPurposes((prev) => prev.filter((vp) => vp.id !== id));
    alert("Visit purpose deleted successfully!");
  };

  // Role Management functions
  const handleAddRole = (newRole: Omit<Role, "id">) => {
    const role: Role = {
      ...newRole,
      id: `ROLE${Date.now()}`,
    };
    setRoles((prev) => [...prev, role]);
    alert("Role created successfully!");
  };

  const handleUpdateRole = (id: string, updatedData: Partial<Role>) => {
    setRoles((prev) =>
      prev.map((role) => (role.id === id ? { ...role, ...updatedData } : role))
    );
    alert("Role updated successfully!");
  };

  const handleDeleteRole = (id: string) => {
    // Check if role is being used by any users
    const isRoleInUse = systemUsers.some((user) => user.roleId === id);
    if (isRoleInUse) {
      alert("Cannot delete role. It is assigned to one or more users.");
      return;
    }
    setRoles((prev) => prev.filter((role) => role.id !== id));
    setRoleRights((prev) => prev.filter((right) => right.roleId !== id));
    alert("Role deleted successfully!");
  };

  const handleUpdateRoleRights = (roleId: string, rights: Omit<RoleRight, "roleId">[]) => {
    // Remove existing rights for this role
    setRoleRights((prev) => [
      ...prev.filter((r) => r.roleId !== roleId),
      ...rights.map((r) => ({ ...r, roleId })),
    ]);
    alert("Role rights updated successfully!");
  };

  // Employee Management functions
  const handleAddEmployee = (newEmployee: Omit<Employee, "id">) => {
    const employee: Employee = {
      ...newEmployee,
      id: `EMP${Date.now()}`,
    };
    setEmployees((prev) => [...prev, employee]);
    alert("Employee created successfully!");
  };

  const handleUpdateEmployee = (id: string, updatedData: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updatedData } : emp))
    );
    alert("Employee updated successfully!");
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    alert("Employee deleted successfully!");
  };

  // Get statistics
  const stats = {
    totalUsers: systemUsers.length,
    activeUsers: systemUsers.filter((u) => u.isActive).length,
    totalRoles: roles.length,
    totalEmployees: employees.length,
    totalBranches: branches.length,
    totalVisitPurposes: visitPurposes.length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 shadow-lg sticky top-0 z-40">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">Central Admin Portal</h1>
                <p className="text-xs text-purple-100">Master Data Management System</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onLogout} className="text-white hover:bg-purple-700">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          <div className="bg-purple-500 rounded px-3 py-2">
            <p className="text-xs text-purple-100">Logged in as</p>
            <p className="font-medium">{user.username} - Central Admin Team</p>
          </div>
        </div>
      </header>

      {/* Statistics Dashboard */}
      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <UsersIcon className="w-6 h-6 mx-auto mb-1 text-blue-600" />
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
                <p className="text-xs text-gray-600">Total Users</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <ShieldCheck className="w-6 h-6 mx-auto mb-1 text-green-600" />
                <p className="text-2xl font-bold">{stats.activeUsers}</p>
                <p className="text-xs text-gray-600">Active Users</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <Shield className="w-6 h-6 mx-auto mb-1 text-purple-600" />
                <p className="text-2xl font-bold">{stats.totalRoles}</p>
                <p className="text-xs text-gray-600">Roles</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <Briefcase className="w-6 h-6 mx-auto mb-1 text-orange-600" />
                <p className="text-2xl font-bold">{stats.totalEmployees}</p>
                <p className="text-xs text-gray-600">Employees</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <Database className="w-6 h-6 mx-auto mb-1 text-teal-600" />
                <p className="text-2xl font-bold">{stats.totalBranches}</p>
                <p className="text-xs text-gray-600">Branches</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <Database className="w-6 h-6 mx-auto mb-1 text-pink-600" />
                <p className="text-2xl font-bold">{stats.totalVisitPurposes}</p>
                <p className="text-xs text-gray-600">Visit Purposes</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="roles">Role Master</TabsTrigger>
            <TabsTrigger value="employees">Employee Master</TabsTrigger>
            <TabsTrigger value="visit-purposes">Loan Purpose Master</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Create and manage system users across all branches</CardDescription>
              </CardHeader>
              <CardContent>
                <UserManagement
                  users={systemUsers}
                  onAddUser={handleAddUser}
                  onUpdateUser={handleUpdateUser}
                  onDeleteUser={handleDeleteUser}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roles">
            <Card>
              <CardHeader>
                <CardTitle>Role Master & Role Rights</CardTitle>
                <CardDescription>Define roles and configure screen access permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <RoleManagement
                  roles={roles}
                  roleRights={roleRights}
                  onAddRole={handleAddRole}
                  onUpdateRole={handleUpdateRole}
                  onDeleteRole={handleDeleteRole}
                  onUpdateRoleRights={handleUpdateRoleRights}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="employees">
            <Card>
              <CardHeader>
                <CardTitle>Employee Master</CardTitle>
                <CardDescription>Manage employees for token allocation across branches</CardDescription>
              </CardHeader>
              <CardContent>
                <EmployeeManagement
                  employees={employees}
                  branches={branches}
                  onAddEmployee={handleAddEmployee}
                  onUpdateEmployee={handleUpdateEmployee}
                  onDeleteEmployee={handleDeleteEmployee}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visit-purposes">
            <Card>
              <CardHeader>
                <CardTitle>Loan Purpose Master</CardTitle>
                <CardDescription>Manage visit/loan purpose options for visitor registration</CardDescription>
              </CardHeader>
              <CardContent>
                <VisitPurposeManagement
                  visitPurposes={visitPurposes}
                  onAddVisitPurpose={handleAddVisitPurpose}
                  onUpdateVisitPurpose={handleUpdateVisitPurpose}
                  onDeleteVisitPurpose={handleDeleteVisitPurpose}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
