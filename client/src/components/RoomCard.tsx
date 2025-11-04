import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, Zap, Shield } from "lucide-react";

interface RoomCardProps {
  name: string;
  userCount: number;
  bandwidthLimit: number;
  bandwidthUsage: number;
  qosPriority: "high" | "medium" | "low";
  isIsolated: boolean;
  onJoin: () => void;
}

export default function RoomCard({
  name,
  userCount,
  bandwidthLimit,
  bandwidthUsage,
  qosPriority,
  isIsolated,
  onJoin
}: RoomCardProps) {
  const usagePercent = (bandwidthUsage / bandwidthLimit) * 100;
  
  const priorityColors = {
    high: "bg-chart-3 text-white",
    medium: "bg-chart-4 text-white",
    low: "bg-muted text-muted-foreground"
  };

  return (
    <Card className="hover-elevate">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2">
          <span className="truncate" data-testid={`room-name-${name}`}>{name}</span>
          {isIsolated && (
            <Shield className="w-4 h-4 text-primary flex-shrink-0" data-testid="icon-isolated" />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4" />
            <span data-testid={`user-count-${name}`}>{userCount} users</span>
          </div>
          <Badge className={priorityColors[qosPriority]} data-testid={`qos-${name}`}>
            {qosPriority.toUpperCase()} QoS
          </Badge>
        </div>
        
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Zap className="w-3 h-3" />
              <span>Bandwidth</span>
            </div>
            <span className="font-mono" data-testid={`bandwidth-${name}`}>
              {bandwidthUsage}/{bandwidthLimit} Mbps
            </span>
          </div>
          <Progress value={usagePercent} className="h-1.5" data-testid={`progress-${name}`} />
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={onJoin}
          data-testid={`button-join-${name}`}
        >
          Join Room
        </Button>
      </CardFooter>
    </Card>
  );
}
