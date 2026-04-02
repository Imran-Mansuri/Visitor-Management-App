export interface Branch {
  id: string;
  name: string;
  code: string;
  location: string;
}

export interface Employee {
  id: string;
  name: string;
  empCode: string;
  branchId: string;
  role: string;
  isActive: boolean;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

export interface RoleRight {
  roleId: string;
  screenName: "visitor" | "queue" | "admin" | "users" | "masters";
  canView: boolean;
}

export interface SystemUser {
  id: string;
  username: string;
  password: string;
  fullName: string;
  branchId: string;
  roleId: string;
  isActive: boolean;
  isCentralAdmin?: boolean;
}

export interface User {
  username: string;
  branchId: string;
  branchName: string;
  roleId: string;
  roleName: string;
  isCentralAdmin?: boolean;
}

export interface VisitPurpose {
  id: string;
  name: string;
  isActive: boolean;
}

export interface Token {
  id: string;
  tokenNumber: string;
  name: string;
  mobileNumber: string;
  customerType: "new" | "existing";
  loanAccountNumber?: string;
  visitPurpose: string;
  status: "waiting" | "in-service" | "completed";
  timestamp: Date;
  assignedToEmployeeId?: string;
  assignedToEmployeeName?: string;
}