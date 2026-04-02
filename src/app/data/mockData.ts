import type { Branch, Employee, SystemUser, VisitPurpose, Role, RoleRight } from "../types";

// Mock branch data
export const branches: Branch[] = [
  { id: "BR001", name: "Main Branch", code: "MB", location: "City Center" },
  { id: "BR002", name: "North Branch", code: "NB", location: "North District" },
  { id: "BR003", name: "South Branch", code: "SB", location: "South District" },
  { id: "BR004", name: "East Branch", code: "EB", location: "East District" },
  { id: "BR005", name: "West Branch", code: "WB", location: "West District" },
];

// Mock roles
export const roles: Role[] = [
  { id: "ROLE001", name: "Admin", description: "Full system access including user and master management", isActive: true },
  { id: "ROLE002", name: "Staff", description: "Basic access to visitor registration and queue management", isActive: true },
  { id: "ROLE003", name: "Manager", description: "Access to all operational screens except user management", isActive: true },
];

// Mock role rights mapping
export const roleRights: RoleRight[] = [
  // Admin - Full Access
  { roleId: "ROLE001", screenName: "visitor", canView: true },
  { roleId: "ROLE001", screenName: "queue", canView: true },
  { roleId: "ROLE001", screenName: "admin", canView: true },
  { roleId: "ROLE001", screenName: "users", canView: true },
  { roleId: "ROLE001", screenName: "masters", canView: true },
  
  // Staff - Limited Access
  { roleId: "ROLE002", screenName: "visitor", canView: true },
  { roleId: "ROLE002", screenName: "queue", canView: true },
  { roleId: "ROLE002", screenName: "admin", canView: false },
  { roleId: "ROLE002", screenName: "users", canView: false },
  { roleId: "ROLE002", screenName: "masters", canView: false },
  
  // Manager - Operational Access
  { roleId: "ROLE003", screenName: "visitor", canView: true },
  { roleId: "ROLE003", screenName: "queue", canView: true },
  { roleId: "ROLE003", screenName: "admin", canView: true },
  { roleId: "ROLE003", screenName: "users", canView: false },
  { roleId: "ROLE003", screenName: "masters", canView: true },
];

// Mock employee data (for token allocation)
export const employees: Employee[] = [
  // Main Branch employees
  { id: "EMP001", name: "Rajesh Kumar", empCode: "E001", branchId: "BR001", role: "Loan Officer", isActive: true },
  { id: "EMP002", name: "Priya Sharma", empCode: "E002", branchId: "BR001", role: "Senior Manager", isActive: true },
  { id: "EMP003", name: "Amit Patel", empCode: "E003", branchId: "BR001", role: "Customer Service", isActive: true },
  
  // North Branch employees
  { id: "EMP004", name: "Sneha Reddy", empCode: "E004", branchId: "BR002", role: "Loan Officer", isActive: true },
  { id: "EMP005", name: "Vikram Singh", empCode: "E005", branchId: "BR002", role: "Branch Manager", isActive: true },
  
  // South Branch employees
  { id: "EMP006", name: "Anjali Desai", empCode: "E006", branchId: "BR003", role: "Loan Officer", isActive: true },
  { id: "EMP007", name: "Karthik Iyer", empCode: "E007", branchId: "BR003", role: "Customer Service", isActive: true },
  
  // East Branch employees
  { id: "EMP008", name: "Meera Nair", empCode: "E008", branchId: "BR004", role: "Loan Officer", isActive: true },
  { id: "EMP009", name: "Ravi Verma", empCode: "E009", branchId: "BR004", role: "Senior Manager", isActive: true },
  
  // West Branch employees
  { id: "EMP010", name: "Sunita Gupta", empCode: "E010", branchId: "BR005", role: "Loan Officer", isActive: true },
  { id: "EMP011", name: "Deepak Joshi", empCode: "E011", branchId: "BR005", role: "Customer Service", isActive: true },
];

// Mock system users with branch and role assignments
export const systemUsers: SystemUser[] = [
  {
    id: "USER001",
    username: "admin",
    password: "admin123",
    fullName: "Admin User",
    branchId: "BR001",
    roleId: "ROLE001",
    isActive: true,
    isCentralAdmin: false,
  },
  {
    id: "USER002",
    username: "staff1",
    password: "staff123",
    fullName: "Staff Member 1",
    branchId: "BR001",
    roleId: "ROLE002",
    isActive: true,
    isCentralAdmin: false,
  },
  {
    id: "USER003",
    username: "staff2",
    password: "staff123",
    fullName: "Staff Member 2",
    branchId: "BR002",
    roleId: "ROLE002",
    isActive: true,
    isCentralAdmin: false,
  },
  {
    id: "USER004",
    username: "manager1",
    password: "manager123",
    fullName: "Manager User 1",
    branchId: "BR003",
    roleId: "ROLE003",
    isActive: true,
    isCentralAdmin: false,
  },
  {
    id: "USER005",
    username: "centraladmin",
    password: "central123",
    fullName: "Central Admin",
    branchId: "BR001", // Central office
    roleId: "ROLE001",
    isActive: true,
    isCentralAdmin: true,
  },
];

// Mock visit purposes
export const visitPurposes: VisitPurpose[] = [
  { id: "VP001", name: "New Loan", isActive: true },
  { id: "VP002", name: "Loan Repayment", isActive: true },
  { id: "VP003", name: "Top Up Loan", isActive: true },
  { id: "VP004", name: "Loan Closer", isActive: true },
  { id: "VP005", name: "General Inquiry", isActive: true },
];