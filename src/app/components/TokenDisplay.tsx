import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { CheckCircle2, Clock } from "lucide-react";

interface TokenDisplayProps {
  tokenNumber: string;
  name: string;
  position: number;
  onClose: () => void;
}

export function TokenDisplay({ tokenNumber, name, position, onClose }: TokenDisplayProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
          </div>
          <CardTitle>Token Generated Successfully!</CardTitle>
          <CardDescription>Please wait for your turn</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <p className="text-sm text-gray-600 mb-2">Your Token Number</p>
            <p className="text-5xl font-bold text-blue-600">{tokenNumber}</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Name:</span>
              <span className="font-medium">{name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Position in Queue:</span>
              <span className="font-medium flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {position}
              </span>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800 text-center">
              Please stay in the waiting area. Your token will be called soon.
            </p>
          </div>

          <Button onClick={onClose} className="w-full">
            Close
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
