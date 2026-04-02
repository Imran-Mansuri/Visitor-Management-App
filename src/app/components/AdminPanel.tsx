import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { SkipForward, CheckCircle, RefreshCw, UserCheck } from "lucide-react";
import type { Token, VisitPurpose } from "../types";

interface AdminPanelProps {
  tokens: Token[];
  onCallNext: () => void;
  onComplete: (tokenId: string) => void;
  onReset: () => void;
  onAllocateClick: (token: Token) => void;
  visitPurposes: VisitPurpose[];
}

export function AdminPanel({ tokens, onCallNext, onComplete, onReset, onAllocateClick, visitPurposes }: AdminPanelProps) {
  const currentToken = tokens.find((t) => t.status === "in-service");
  const waitingCount = tokens.filter((t) => t.status === "waiting").length;
  const completedCount = tokens.filter((t) => t.status === "completed").length;

  const getVisitPurposeName = (id: string) => {
    return visitPurposes.find((vp) => vp.id === id)?.name || "Unknown";
  };

  const getStatusBadge = (status: Token["status"]) => {
    switch (status) {
      case "waiting":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">Waiting</Badge>;
      case "in-service":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">In Service</Badge>;
      case "completed":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">Completed</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Control Panel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <p className="text-xl font-bold text-yellow-700">{waitingCount}</p>
              <p className="text-xs text-yellow-600">Waiting</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-xl font-bold text-blue-700">{currentToken ? 1 : 0}</p>
              <p className="text-xs text-blue-600">In Service</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-xl font-bold text-green-700">{completedCount}</p>
              <p className="text-xs text-green-600">Completed</p>
            </div>
          </div>

          {currentToken && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 space-y-2">
              <p className="text-sm text-blue-600 mb-1">Current Token</p>
              <p className="text-2xl font-bold text-blue-700">{currentToken.tokenNumber}</p>
              <p className="text-sm text-gray-600">{currentToken.name}</p>
              <p className="text-xs text-gray-500">Mobile: {currentToken.mobileNumber}</p>
              <p className="text-xs text-gray-500">
                Customer: <span className="font-medium">{currentToken.customerType === "new" ? "New" : "Existing"}</span>
              </p>
              {currentToken.loanAccountNumber && (
                <p className="text-xs text-gray-500">Account: {currentToken.loanAccountNumber}</p>
              )}
              <p className="text-xs text-gray-500">
                Purpose: <span className="font-medium">{getVisitPurposeName(currentToken.visitPurpose)}</span>
              </p>
              {currentToken.assignedToEmployeeName && (
                <div className="flex items-center gap-1 mt-2 pt-2 border-t border-blue-200">
                  <UserCheck className="w-3 h-3 text-blue-600" />
                  <p className="text-xs text-blue-600">Assigned to: <strong>{currentToken.assignedToEmployeeName}</strong></p>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              onClick={onCallNext}
              disabled={waitingCount === 0}
              className="flex-1"
              variant="default"
            >
              <SkipForward className="w-4 h-4 mr-2" />
              Call Next
            </Button>
            {currentToken && (
              <Button
                onClick={() => onComplete(currentToken.id)}
                className="flex-1"
                variant="outline"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete
              </Button>
            )}
          </div>

          <Button onClick={onReset} variant="outline" className="w-full" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset All
          </Button>
        </CardContent>
      </Card>

      {/* All Tokens */}
      <Card>
        <CardHeader>
          <CardTitle>All Tokens ({tokens.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {tokens.length > 0 ? (
              tokens.map((token) => (
                <div
                  key={token.id}
                  className={`p-3 rounded-lg border ${
                    token.status === "in-service"
                      ? "bg-blue-50 border-blue-300"
                      : "bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold">{token.tokenNumber}</p>
                    {getStatusBadge(token.status)}
                  </div>
                  <p className="text-sm">{token.name}</p>
                  <div className="text-xs text-gray-500 mt-1">
                    <p>Mobile: {token.mobileNumber}</p>
                    <p>Customer: {token.customerType === "new" ? "New" : "Existing"}</p>
                    {token.loanAccountNumber && <p>Account: {token.loanAccountNumber}</p>}
                    <p>Purpose: {getVisitPurposeName(token.visitPurpose)}</p>
                    <p>Time: {token.timestamp.toLocaleTimeString()}</p>
                    {token.assignedToEmployeeName && (
                      <p className="text-blue-600 font-medium">
                        <UserCheck className="w-3 h-3 inline mr-1" />
                        Assigned to: {token.assignedToEmployeeName}
                      </p>
                    )}
                  </div>
                  {token.status === "waiting" && (
                    <Button
                      onClick={() => onAllocateClick(token)}
                      className="mt-2 w-full"
                      variant="outline"
                      size="sm"
                    >
                      <UserCheck className="w-4 h-4 mr-2" />
                      {token.assignedToEmployeeName ? "Reassign" : "Allocate"}
                    </Button>
                  )}
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-4">No tokens yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}