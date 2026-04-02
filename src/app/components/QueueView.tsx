import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, CheckCircle, Users, User } from "lucide-react";
import type { Token } from "../types";

interface QueueViewProps {
  tokens: Token[];
}

export function QueueView({ tokens }: QueueViewProps) {
  const currentToken = tokens.find((t) => t.status === "in-service");
  const waitingTokens = tokens.filter((t) => t.status === "waiting");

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
      {/* Current Token */}
      {currentToken ? (
        <Card className="border-2 border-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-600">
              <Users className="w-5 h-5" />
              Now Serving
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <p className="text-4xl font-bold text-blue-600">{currentToken.tokenNumber}</p>
              <p className="text-sm text-gray-600">{currentToken.name}</p>
              {getStatusBadge(currentToken.status)}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No token currently being served</p>
          </CardContent>
        </Card>
      )}

      {/* Waiting Queue */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Waiting Queue ({waitingTokens.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {waitingTokens.length > 0 ? (
            <div className="space-y-2">
              {waitingTokens.map((token, index) => (
                <div
                  key={token.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium border">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{token.tokenNumber}</p>
                      <p className="text-sm text-gray-600">{token.name}</p>
                    </div>
                  </div>
                  {getStatusBadge(token.status)}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">
              <p className="text-sm">No tokens in queue</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-2xl font-bold text-blue-600">{waitingTokens.length}</p>
            <p className="text-sm text-gray-600">Waiting</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-2xl font-bold text-green-600">
              {tokens.filter((t) => t.status === "completed").length}
            </p>
            <p className="text-sm text-gray-600">Completed</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}