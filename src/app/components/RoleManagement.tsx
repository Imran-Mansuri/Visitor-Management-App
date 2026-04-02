import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Plus, Edit, Trash2, Save, X, ShieldCheck } from "lucide-react";
import type { Role, RoleRight } from "../types";

interface RoleManagementProps {
  roles: Role[];
  roleRights: RoleRight[];
  onAddRole: (role: Omit<Role, "id">) => void;
  onUpdateRole: (id: string, data: Partial<Role>) => void;
  onDeleteRole: (id: string) => void;
  onUpdateRoleRights: (roleId: string, rights: Omit<RoleRight, "roleId">[]) => void;
}

const AVAILABLE_SCREENS = [
  { value: "visitor", label: "Visitor Registration" },
  { value: "queue", label: "Queue View" },
  { value: "admin", label: "Admin Panel" },
  { value: "users", label: "User Management" },
  { value: "masters", label: "Masters" },
] as const;

export function RoleManagement({
  roles,
  roleRights,
  onAddRole,
  onUpdateRole,
  onDeleteRole,
  onUpdateRoleRights,
}: RoleManagementProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [managingRightsId, setManagingRightsId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isActive: true,
  });

  const [selectedRights, setSelectedRights] = useState<Record<string, boolean>>({});

  const handleStartAdd = () => {
    setFormData({
      name: "",
      description: "",
      isActive: true,
    });
    setIsAdding(true);
    setEditingId(null);
    setManagingRightsId(null);
  };

  const handleStartEdit = (role: Role) => {
    setFormData({
      name: role.name,
      description: role.description,
      isActive: role.isActive,
    });
    setEditingId(role.id);
    setIsAdding(false);
    setManagingRightsId(null);
  };

  const handleStartManageRights = (roleId: string) => {
    const currentRights = roleRights.filter((r) => r.roleId === roleId);
    const rightsMap: Record<string, boolean> = {};
    
    AVAILABLE_SCREENS.forEach((screen) => {
      const right = currentRights.find((r) => r.screenName === screen.value);
      rightsMap[screen.value] = right?.canView || false;
    });

    setSelectedRights(rightsMap);
    setManagingRightsId(roleId);
    setIsAdding(false);
    setEditingId(null);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setManagingRightsId(null);
    setFormData({
      name: "",
      description: "",
      isActive: true,
    });
    setSelectedRights({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter role name");
      return;
    }

    if (isAdding) {
      onAddRole(formData);
    } else if (editingId) {
      onUpdateRole(editingId, formData);
    }

    handleCancel();
  };

  const handleSaveRights = () => {
    if (!managingRightsId) return;

    const rights: Omit<RoleRight, "roleId">[] = AVAILABLE_SCREENS.map((screen) => ({
      screenName: screen.value,
      canView: selectedRights[screen.value] || false,
    }));

    onUpdateRoleRights(managingRightsId, rights);
    handleCancel();
  };

  const handleDelete = (id: string, roleName: string) => {
    if (confirm(`Are you sure you want to delete role "${roleName}"?`)) {
      onDeleteRole(id);
    }
  };

  const getRoleRightsSummary = (roleId: string) => {
    const rights = roleRights.filter((r) => r.roleId === roleId && r.canView);
    return rights.length > 0 
      ? rights.map((r) => {
          const screen = AVAILABLE_SCREENS.find((s) => s.value === r.screenName);
          return screen?.label || r.screenName;
        }).join(", ")
      : "No access";
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                Role Management
              </CardTitle>
              <CardDescription>Manage system roles and their screen access rights</CardDescription>
            </div>
            {!isAdding && !editingId && !managingRightsId && (
              <Button onClick={handleStartAdd} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Role
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {/* Add/Edit Form */}
          {(isAdding || editingId) && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold mb-4">{isAdding ? "Add New Role" : "Edit Role"}</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Role Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Manager, Supervisor"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter role description"
                    rows={3}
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

          {/* Manage Rights Form */}
          {managingRightsId && (
            <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-semibold mb-4">Manage Screen Access Rights</h3>
              
              <div className="space-y-3">
                {AVAILABLE_SCREENS.map((screen) => (
                  <div key={screen.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={screen.value}
                      checked={selectedRights[screen.value] || false}
                      onCheckedChange={(checked) =>
                        setSelectedRights({ ...selectedRights, [screen.value]: checked as boolean })
                      }
                    />
                    <Label htmlFor={screen.value} className="cursor-pointer">
                      {screen.label}
                    </Label>
                  </div>
                ))}

                <div className="flex gap-2 pt-2">
                  <Button type="button" onClick={handleSaveRights}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Rights
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Roles List */}
          {!isAdding && !editingId && !managingRightsId && (
            <div className="space-y-3">
              {roles.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No roles found. Add your first role!</p>
              ) : (
                roles.map((role) => (
                  <Card key={role.id}>
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">{role.name}</h4>
                              {role.isActive ? (
                                <Badge className="bg-green-500">Active</Badge>
                              ) : (
                                <Badge variant="secondary">Inactive</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{role.description}</p>
                            <div className="text-xs text-gray-500">
                              <span className="font-medium">Access Rights:</span> {getRoleRightsSummary(role.id)}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleStartManageRights(role.id)}
                            >
                              <ShieldCheck className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleStartEdit(role)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(role.id, role.name)}
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
