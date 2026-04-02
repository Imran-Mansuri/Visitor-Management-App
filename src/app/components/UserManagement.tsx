import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { UserPlus, Edit2, Trash2, Save, X } from "lucide-react";
import { branches, roles } from "../data/mockData";
import type { SystemUser } from "../types";

interface UserManagementProps {
  users: SystemUser[];
  onAddUser: (user: Omit<SystemUser, "id">) => void;
  onUpdateUser: (id: string, user: Partial<SystemUser>) => void;
  onDeleteUser: (id: string) => void;
}

export function UserManagement({ users, onAddUser, onUpdateUser, onDeleteUser }: UserManagementProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  
  // Form state for new user
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    fullName: "",
    branchId: "",
    roleId: "",
    isActive: true,
    isCentralAdmin: false,
  });

  // Form state for editing user
  const [editUser, setEditUser] = useState<SystemUser | null>(null);

  const handleAddUser = () => {
    if (!newUser.username || !newUser.password || !newUser.fullName || !newUser.branchId || !newUser.roleId) {
      alert("Please fill all required fields");
      return;
    }

    // Check if username already exists
    if (users.some((u) => u.username === newUser.username)) {
      alert("Username already exists");
      return;
    }

    onAddUser(newUser);
    setNewUser({
      username: "",
      password: "",
      fullName: "",
      branchId: "",
      roleId: "",
      isActive: true,
      isCentralAdmin: false,
    });
    setShowAddForm(false);
  };

  const handleEditClick = (user: SystemUser) => {
    setEditingUserId(user.id);
    setEditUser({ ...user });
  };

  const handleSaveEdit = () => {
    if (editUser) {
      onUpdateUser(editUser.id, editUser);
      setEditingUserId(null);
      setEditUser(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setEditUser(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      onDeleteUser(id);
    }
  };

  const getBranchName = (branchId: string) => {
    return branches.find((b) => b.id === branchId)?.name || "Unknown";
  };

  const getRoleName = (roleId: string) => {
    return roles.find((r) => r.id === roleId)?.name || "Unknown";
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>User Management</CardTitle>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              size="sm"
              variant={showAddForm ? "outline" : "default"}
            >
              {showAddForm ? (
                <>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add User
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Add User Form */}
          {showAddForm && (
            <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200 space-y-3">
              <h3 className="font-medium text-sm text-blue-900">Create New User</h3>
              
              <div className="space-y-2">
                <Label htmlFor="new-fullname">Full Name *</Label>
                <Input
                  id="new-fullname"
                  value={newUser.fullName}
                  onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-username">Username *</Label>
                <Input
                  id="new-username"
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  placeholder="Enter username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">Password *</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  placeholder="Enter password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-branch">Branch *</Label>
                <Select value={newUser.branchId} onValueChange={(value) => setNewUser({ ...newUser, branchId: value })}>
                  <SelectTrigger id="new-branch">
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

              <div className="space-y-2">
                <Label htmlFor="new-role">Role *</Label>
                <Select value={newUser.roleId} onValueChange={(value) => setNewUser({ ...newUser, roleId: value })}>
                  <SelectTrigger id="new-role">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.filter(r => r.isActive).map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        {role.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={newUser.isActive}
                    onChange={(e) => setNewUser({ ...newUser, isActive: e.target.checked })}
                    className="rounded"
                  />
                  Active
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={newUser.isCentralAdmin}
                    onChange={(e) => setNewUser({ ...newUser, isCentralAdmin: e.target.checked })}
                    className="rounded"
                  />
                  Central Admin Access
                </label>
              </div>

              <Button onClick={handleAddUser} className="w-full">
                <UserPlus className="w-4 h-4 mr-2" />
                Create User
              </Button>
            </div>
          )}

          {/* Users List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {users.length > 0 ? (
              users.map((user) => (
                <div key={user.id} className="p-3 rounded-lg border bg-white">
                  {editingUserId === user.id && editUser ? (
                    // Edit Mode
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label htmlFor={`edit-fullname-${user.id}`}>Full Name</Label>
                        <Input
                          id={`edit-fullname-${user.id}`}
                          value={editUser.fullName}
                          onChange={(e) => setEditUser({ ...editUser, fullName: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`edit-username-${user.id}`}>Username</Label>
                        <Input
                          id={`edit-username-${user.id}`}
                          value={editUser.username}
                          onChange={(e) => setEditUser({ ...editUser, username: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`edit-password-${user.id}`}>Password</Label>
                        <Input
                          id={`edit-password-${user.id}`}
                          type="password"
                          value={editUser.password}
                          onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                          placeholder="Enter new password"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`edit-branch-${user.id}`}>Branch</Label>
                        <Select
                          value={editUser.branchId}
                          onValueChange={(value) => setEditUser({ ...editUser, branchId: value })}
                        >
                          <SelectTrigger id={`edit-branch-${user.id}`}>
                            <SelectValue />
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

                      <div className="space-y-2">
                        <Label htmlFor={`edit-role-${user.id}`}>Role</Label>
                        <Select
                          value={editUser.roleId}
                          onValueChange={(value) => setEditUser({ ...editUser, roleId: value })}
                        >
                          <SelectTrigger id={`edit-role-${user.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {roles.filter(r => r.isActive).map((role) => (
                              <SelectItem key={role.id} value={role.id}>
                                {role.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={editUser.isActive}
                            onChange={(e) => setEditUser({ ...editUser, isActive: e.target.checked })}
                            className="rounded"
                          />
                          Active
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={editUser.isCentralAdmin || false}
                            onChange={(e) => setEditUser({ ...editUser, isCentralAdmin: e.target.checked })}
                            className="rounded"
                          />
                          Central Admin Access
                        </label>
                      </div>

                      <div className="flex gap-2">
                        <Button onClick={handleSaveEdit} className="flex-1" size="sm">
                          <Save className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button onClick={handleCancelEdit} variant="outline" className="flex-1" size="sm">
                          <X className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <p className="font-medium">{user.fullName}</p>
                            <Badge variant="default">
                              {getRoleName(user.roleId)}
                            </Badge>
                            {user.isCentralAdmin && (
                              <Badge className="bg-purple-600">
                                Central Admin
                              </Badge>
                            )}
                            <Badge variant={user.isActive ? "outline" : "destructive"}>
                              {user.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">@{user.username}</p>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        <p>Branch: {getBranchName(user.branchId)}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleEditClick(user)}
                          variant="outline"
                          size="sm"
                          className="flex-1"
                        >
                          <Edit2 className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDelete(user.id)}
                          variant="outline"
                          size="sm"
                          className="flex-1 text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-4">No users found</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}