import { useState } from "react";
import PolicyConfigPanel from "@/components/PolicyConfigPanel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Zap, Activity } from "lucide-react";

export default function Policies() {
  const [selectedRoom, setSelectedRoom] = useState("General Discussion");

  const rooms = [
    { name: "General Discussion", qos: "high", bandwidth: 10, isolated: true },
    { name: "Technical Support", qos: "medium", bandwidth: 5, isolated: true },
    { name: "Random Chat", qos: "low", bandwidth: 8, isolated: false },
  ];

  const handleApplyPolicy = (config: any) => {
    console.log("Applying policy for", selectedRoom, config);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">SDN Policy Management</h1>
        <p className="text-muted-foreground mt-1">
          Configure network policies and QoS settings for chat rooms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Room Policies</h2>
          {rooms.map((room) => (
            <Card
              key={room.name}
              className={`cursor-pointer transition-all ${
                selectedRoom === room.name
                  ? "ring-2 ring-primary"
                  : "hover-elevate"
              }`}
              onClick={() => setSelectedRoom(room.name)}
              data-testid={`room-policy-${room.name}`}
            >
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  <span>{room.name}</span>
                  {room.isolated && (
                    <Shield className="w-4 h-4 text-primary" />
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-chart-3 text-white">
                    {room.qos.toUpperCase()} QoS
                  </Badge>
                  <Badge variant="secondary">
                    <Zap className="w-3 h-3 mr-1" />
                    {room.bandwidth} Mbps
                  </Badge>
                  {room.isolated && (
                    <Badge variant="outline">
                      <Shield className="w-3 h-3 mr-1" />
                      Isolated
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <PolicyConfigPanel roomName={selectedRoom} onApply={handleApplyPolicy} />
      </div>
    </div>
  );
}
