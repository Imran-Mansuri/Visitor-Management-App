import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Target, Edit2, Trash2, Save, X, Plus } from "lucide-react";
import type { VisitPurpose } from "../types";

interface VisitPurposeManagementProps {
  visitPurposes: VisitPurpose[];
  onAddVisitPurpose: (visitPurpose: Omit<VisitPurpose, "id">) => void;
  onUpdateVisitPurpose: (id: string, visitPurpose: Partial<VisitPurpose>) => void;
  onDeleteVisitPurpose: (id: string) => void;
}

export function VisitPurposeManagement({
  visitPurposes,
  onAddVisitPurpose,
  onUpdateVisitPurpose,
  onDeleteVisitPurpose,
}: VisitPurposeManagementProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form state for new visit purpose
  const [newPurpose, setNewPurpose] = useState({
    name: "",
    isActive: true,
  });

  // Form state for editing visit purpose
  const [editPurpose, setEditPurpose] = useState<VisitPurpose | null>(null);

  const handleAddPurpose = () => {
    if (!newPurpose.name.trim()) {
      alert("Please enter a visit purpose name");
      return;
    }

    // Check if name already exists
    if (visitPurposes.some((vp) => vp.name.toLowerCase() === newPurpose.name.toLowerCase())) {
      alert("This visit purpose already exists");
      return;
    }

    onAddVisitPurpose(newPurpose);
    setNewPurpose({
      name: "",
      isActive: true,
    });
    setShowAddForm(false);
  };

  const handleEditClick = (visitPurpose: VisitPurpose) => {
    setEditingId(visitPurpose.id);
    setEditPurpose({ ...visitPurpose });
  };

  const handleSaveEdit = () => {
    if (editPurpose) {
      if (!editPurpose.name.trim()) {
        alert("Please enter a visit purpose name");
        return;
      }

      onUpdateVisitPurpose(editPurpose.id, editPurpose);
      setEditingId(null);
      setEditPurpose(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditPurpose(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this visit purpose?")) {
      onDeleteVisitPurpose(id);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Visit Purpose Master</CardTitle>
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
                  <Plus className="w-4 h-4 mr-2" />
                  Add Purpose
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Add Form */}
          {showAddForm && (
            <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200 space-y-3">
              <h3 className="font-medium text-sm text-blue-900">Create New Visit Purpose</h3>
              
              <div className="space-y-2">
                <Label htmlFor="new-purpose-name">Purpose Name *</Label>
                <Input
                  id="new-purpose-name"
                  value={newPurpose.name}
                  onChange={(e) => setNewPurpose({ ...newPurpose, name: e.target.value })}
                  placeholder="Enter visit purpose name"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="new-purpose-active"
                  checked={newPurpose.isActive}
                  onChange={(e) => setNewPurpose({ ...newPurpose, isActive: e.target.checked })}
                  className="rounded"
                />
                <Label htmlFor="new-purpose-active" className="cursor-pointer">
                  Active
                </Label>
              </div>

              <Button onClick={handleAddPurpose} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Create Purpose
              </Button>
            </div>
          )}

          {/* Visit Purposes List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {visitPurposes.length > 0 ? (
              visitPurposes.map((vp) => (
                <div key={vp.id} className="p-3 rounded-lg border bg-white">
                  {editingId === vp.id && editPurpose ? (
                    // Edit Mode
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label htmlFor={`edit-name-${vp.id}`}>Purpose Name</Label>
                        <Input
                          id={`edit-name-${vp.id}`}
                          value={editPurpose.name}
                          onChange={(e) => setEditPurpose({ ...editPurpose, name: e.target.value })}
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`edit-active-${vp.id}`}
                          checked={editPurpose.isActive}
                          onChange={(e) => setEditPurpose({ ...editPurpose, isActive: e.target.checked })}
                          className="rounded"
                        />
                        <Label htmlFor={`edit-active-${vp.id}`} className="cursor-pointer">
                          Active
                        </Label>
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
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-gray-600" />
                          <p className="font-medium">{vp.name}</p>
                        </div>
                        <Badge variant={vp.isActive ? "outline" : "destructive"}>
                          {vp.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleEditClick(vp)}
                          variant="outline"
                          size="sm"
                          className="flex-1"
                        >
                          <Edit2 className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDelete(vp.id)}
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
              <p className="text-center text-gray-500 py-4">No visit purposes found</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
