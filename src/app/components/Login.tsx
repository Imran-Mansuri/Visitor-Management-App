import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Lock, User as UserIcon } from "lucide-react";
import { branches, systemUsers, roles } from "../data/mockData";
import type { User } from "../types";

interface LoginProps {
  onLogin: (user: User) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    // Authenticate user from systemUsers
    const authenticatedUser = systemUsers.find(
      (u) => u.username === username && u.password === password && u.isActive
    );

    if (authenticatedUser) {
      const userBranch = branches.find((b) => b.id === authenticatedUser.branchId);
      const userRole = roles.find((r) => r.id === authenticatedUser.roleId);
      
      if (userBranch && userRole) {
        onLogin({
          username: authenticatedUser.username,
          branchId: authenticatedUser.branchId,
          branchName: userBranch.name,
          roleId: authenticatedUser.roleId,
          roleName: userRole.name,
          isCentralAdmin: authenticatedUser.isCentralAdmin || false,
        });
      }
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-3 text-center">
          <div className="flex justify-center">
            <div className="bg-blue-600 p-4 rounded-full">
              <UserIcon className="w-12 h-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">Bank Visitor Management</CardTitle>
          <CardDescription>Login to access the token system</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username *</Label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
              <p className="text-xs text-blue-700">
                <strong>Demo Credentials:</strong><br />
                Central Admin: centraladmin / central123<br />
                Branch Admin: admin / admin123 (Main Branch)<br />
                Staff: staff1 / staff123 (Main Branch)<br />
                Manager: manager1 / manager123 (South Branch)
              </p>
            </div>

            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}