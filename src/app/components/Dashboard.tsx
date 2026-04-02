import { useState } from "react";
import { TokenForm } from "./TokenForm";
import { TokenDisplay } from "./TokenDisplay";
import { QueueView } from "./QueueView";
import { AdminPanel } from "./AdminPanel";
import { TokenAllocation } from "./TokenAllocation";
import { UserManagement } from "./UserManagement";
import { VisitPurposeManagement } from "./VisitPurposeManagement";
import { RoleManagement } from "./RoleManagement";
import { EmployeeManagement } from "./EmployeeManagement";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Building2, LogOut } from "lucide-react";
import type { Token, User, SystemUser, VisitPurpose, Role, RoleRight, Employee } from "../types";
import { 
  employees as initialEmployees, 
  systemUsers as initialSystemUsers, 
  visitPurposes as initialVisitPurposes,
  roles as initialRoles,
  roleRights as initialRoleRights,
  branches
} from "../data/mockData";

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [showTokenDisplay, setShowTokenDisplay] = useState(false);
  const [lastGeneratedToken, setLastGeneratedToken] = useState<Token | null>(null);
  const [tokenCounter, setTokenCounter] = useState(1);
  const [showAllocationModal, setShowAllocationModal] = useState(false);
  const [selectedTokenForAllocation, setSelectedTokenForAllocation] = useState<Token | null>(null);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>(initialSystemUsers);
  const [visitPurposes, setVisitPurposes] = useState<VisitPurpose[]>(initialVisitPurposes);
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [roleRights, setRoleRights] = useState<RoleRight[]>(initialRoleRights);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);

  // Get employees for the logged-in branch
  const branchEmployees = employees.filter((emp) => emp.branchId === user.branchId && emp.isActive);

  // Get user's role rights
  const userRights = roleRights.filter((r) => r.roleId === user.roleId);
  
  const canViewScreen = (screenName: "visitor" | "queue" | "admin" | "users" | "masters") => {
    const right = userRights.find((r) => r.screenName === screenName);
    return right?.canView || false;
  };

  // Get available tabs based on role rights
  const availableTabs = [
    { value: "visitor", label: "Visitor", show: canViewScreen("visitor") },
    { value: "queue", label: "Queue", show: canViewScreen("queue") },
    { value: "admin", label: "Admin", show: canViewScreen("admin") },
  ].filter((tab) => tab.show);

  const tabCount = availableTabs.length;

  const generateTokenNumber = (counter: number) => {
    const prefix = "A";
    const paddedNumber = counter.toString().padStart(3, "0");
    return `${prefix}${paddedNumber}`;
  };

  const handleTokenSubmit = (data: { 
    name: string; 
    mobileNumber: string; 
    loanAccountNumber: string;
    customerType: "new" | "existing";
    visitPurpose: string;
  }) => {
    // Check if this mobile number already has an active token
    const activeToken = tokens.find(
      (token) =>
        token.mobileNumber === data.mobileNumber &&
        (token.status === "waiting" || token.status === "in-service")
    );

    if (activeToken) {
      alert(
        `You already have an active token: ${activeToken.tokenNumber}\nStatus: ${
          activeToken.status === "waiting" ? "Waiting" : "In Service"
        }\n\nPlease wait for your current token to be completed before requesting a new one.`
      );
      return;
    }

    const newToken: Token = {
      id: Date.now().toString(),
      tokenNumber: generateTokenNumber(tokenCounter),
      name: data.name,
      mobileNumber: data.mobileNumber,
      customerType: data.customerType,
      loanAccountNumber: data.loanAccountNumber || undefined,
      visitPurpose: data.visitPurpose,
      status: "waiting",
      timestamp: new Date(),
    };

    setTokens((prev) => [...prev, newToken]);
    setLastGeneratedToken(newToken);
    setShowTokenDisplay(true);
    setTokenCounter((prev) => prev + 1);
  };

  const handleCallNext = () => {
    setTokens((prev) => {
      const updated = [...prev];
      // Complete current in-service token if exists
      const currentIndex = updated.findIndex((t) => t.status === "in-service");
      if (currentIndex !== -1) {
        updated[currentIndex].status = "completed";
      }
      // Call next waiting token
      const nextWaitingIndex = updated.findIndex((t) => t.status === "waiting");
      if (nextWaitingIndex !== -1) {
        updated[nextWaitingIndex].status = "in-service";
      }
      return updated;
    });
  };

  const handleComplete = (tokenId: string) => {
    setTokens((prev) =>
      prev.map((token) => (token.id === tokenId ? { ...token, status: "completed" } : token))
    );
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all tokens?")) {
      setTokens([]);
      setTokenCounter(1);
    }
  };

  const handleAllocateClick = (token: Token) => {
    setSelectedTokenForAllocation(token);
    setShowAllocationModal(true);
  };

  const handleAllocate = (tokenId: string, employeeId: string, employeeName: string) => {
    setTokens((prev) =>
      prev.map((token) =>
        token.id === tokenId
          ? { ...token, assignedToEmployeeId: employeeId, assignedToEmployeeName: employeeName }
          : token
      )
    );
  };

  const getQueuePosition = (token: Token) => {
    const waitingTokens = tokens.filter((t) => t.status === "waiting");
    const position = waitingTokens.findIndex((t) => t.id === token.id);
    return position + 1;
  };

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-lg sticky top-0 z-40">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">Bank Visitor Management</h1>
                <p className="text-xs text-blue-100">Token System</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onLogout} className="text-white hover:bg-blue-700">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          <div className="bg-blue-500 rounded px-3 py-2">
            <p className="text-xs text-blue-100">Branch</p>
            <p className="font-medium">{user.branchName}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4 pb-20">
        <Tabs defaultValue="visitor" className="w-full">
          <TabsList className={`grid w-full grid-cols-${tabCount} mb-4`}>
            {availableTabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {canViewScreen("visitor") && (
            <TabsContent value="visitor" className="space-y-4">
              <TokenForm onSubmit={handleTokenSubmit} existingTokens={tokens} visitPurposes={visitPurposes} />

              {tokens.length > 0 && (
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-600 mb-1">Today's Token Count</p>
                  <p className="text-3xl font-bold text-blue-700">{tokens.length}</p>
                </div>
              )}
            </TabsContent>
          )}

          {canViewScreen("queue") && (
            <TabsContent value="queue">
              <QueueView tokens={tokens} />
            </TabsContent>
          )}

          {canViewScreen("admin") && (
            <TabsContent value="admin">
              <AdminPanel
                tokens={tokens}
                onCallNext={handleCallNext}
                onComplete={handleComplete}
                onReset={handleReset}
                onAllocateClick={handleAllocateClick}
                visitPurposes={visitPurposes}
              />
            </TabsContent>
          )}

          {canViewScreen("users") && (
            <TabsContent value="users">
              <UserManagement
                users={systemUsers}
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
              />
            </TabsContent>
          )}

          {canViewScreen("masters") && (
            <TabsContent value="masters">
              <div className="space-y-4">
                <Tabs defaultValue="visit-purpose" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-4">
                    <TabsTrigger value="visit-purpose">Visit Purpose</TabsTrigger>
                    <TabsTrigger value="roles">Roles</TabsTrigger>
                    <TabsTrigger value="employees">Employees</TabsTrigger>
                  </TabsList>

                  <TabsContent value="visit-purpose">
                    <VisitPurposeManagement
                      visitPurposes={visitPurposes}
                      onAddVisitPurpose={handleAddVisitPurpose}
                      onUpdateVisitPurpose={handleUpdateVisitPurpose}
                      onDeleteVisitPurpose={handleDeleteVisitPurpose}
                    />
                  </TabsContent>

                  <TabsContent value="roles">
                    <RoleManagement
                      roles={roles}
                      roleRights={roleRights}
                      onAddRole={handleAddRole}
                      onUpdateRole={handleUpdateRole}
                      onDeleteRole={handleDeleteRole}
                      onUpdateRoleRights={handleUpdateRoleRights}
                    />
                  </TabsContent>

                  <TabsContent value="employees">
                    <EmployeeManagement
                      employees={employees}
                      branches={branches}
                      onAddEmployee={handleAddEmployee}
                      onUpdateEmployee={handleUpdateEmployee}
                      onDeleteEmployee={handleDeleteEmployee}
                    />
                  </TabsContent>
                </Tabs>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </main>

      {/* Token Display Modal */}
      {showTokenDisplay && lastGeneratedToken && (
        <TokenDisplay
          tokenNumber={lastGeneratedToken.tokenNumber}
          name={lastGeneratedToken.name}
          position={getQueuePosition(lastGeneratedToken)}
          onClose={() => setShowTokenDisplay(false)}
        />
      )}

      {/* Token Allocation Modal */}
      {showAllocationModal && selectedTokenForAllocation && (
        <TokenAllocation
          token={selectedTokenForAllocation}
          employees={branchEmployees}
          onAllocate={handleAllocate}
          onClose={() => {
            setShowAllocationModal(false);
            setSelectedTokenForAllocation(null);
          }}
        />
      )}

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 shadow-lg">
        <div className="max-w-md mx-auto text-center text-xs text-gray-500">
          <p>Please maintain social distancing while waiting</p>
        </div>
      </footer>
    </div>
  );
}