import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { UserCheck, X } from "lucide-react";
import type { Token, Employee } from "../types";

interface TokenAllocationProps {
  token: Token;
  employees: Employee[];
  onAllocate: (tokenId: string, employeeId: string, employeeName: string) => void;
  onClose: () => void;
}

export function TokenAllocation({ token, employees, onAllocate, onClose }: TokenAllocationProps) {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");

  const handleAllocate = () => {
    if (selectedEmployeeId) {
      const employee = employees.find((e) => e.id === selectedEmployeeId);
      if (employee) {
        onAllocate(token.id, employee.id, employee.name);
        onClose();
      }
    }
  };

  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5" />
              Allocate Token to Employee
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Token Details */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-600">Token Number:</span>
                <span className="font-bold text-blue-900">{token.tokenNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-600">Visitor Name:</span>
                <span className="font-medium text-blue-900">{token.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-600">Mobile:</span>
                <span className="text-sm text-blue-900">{token.mobileNumber}</span>
              </div>
              {token.loanAccountNumber && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">Account:</span>
                  <span className="text-sm text-blue-900">{token.loanAccountNumber}</span>
                </div>
              )}
            </div>
          </div>

          {/* Current Assignment */}
          {token.assignedToEmployeeName && (
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-700">
                <strong>Currently Assigned To:</strong> {token.assignedToEmployeeName}
              </p>
            </div>
          )}

          {/* Employee Selection */}
          <div className="space-y-2">
            <Label htmlFor="employee">Select Employee *</Label>
            <Select value={selectedEmployeeId} onValueChange={setSelectedEmployeeId}>
              <SelectTrigger id="employee">
                <SelectValue placeholder="Choose an employee" />
              </SelectTrigger>
              <SelectContent>
                {employees.map((employee) => (
                  <SelectItem key={employee.id} value={employee.id}>
                    {employee.name} ({employee.empCode}) - {employee.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Selected Employee Details */}
          {selectedEmployee && (
            <div className="p-3 bg-gray-50 rounded-lg border">
              <div className="space-y-1">
                <p className="text-sm">
                  <strong>Employee:</strong> {selectedEmployee.name}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Code:</strong> {selectedEmployee.empCode}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Role:</strong> {selectedEmployee.role}
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handleAllocate}
              disabled={!selectedEmployeeId}
              className="flex-1"
            >
              Allocate Token
            </Button>
            <Button onClick={onClose} variant="outline" className="flex-1">
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
