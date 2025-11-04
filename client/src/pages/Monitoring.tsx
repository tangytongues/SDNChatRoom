import MetricsCard from "@/components/MetricsCard";
import BandwidthChart from "@/components/BandwidthChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Activity, Zap, Network, Clock } from "lucide-react";

export default function Monitoring() {
  const roomStats = [
    {
      name: "General Discussion",
      users: 24,
      bandwidth: "6.2 / 10 Mbps",
      messages: 156,
      status: "active",
    },
    {
      name: "Technical Support",
      users: 8,
      bandwidth: "1.8 / 5 Mbps",
      messages: 42,
      status: "active",
    },
    {
      name: "Random Chat",
      users: 15,
      bandwidth: "4.5 / 8 Mbps",
      messages: 89,
      status: "active",
    },
    {
      name: "Development Team",
      users: 12,
      bandwidth: "8.3 / 15 Mbps",
      messages: 234,
      status: "active",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Real-Time Monitoring
        </h1>
        <p className="text-muted-foreground mt-1">
          Live network statistics and room analytics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Total Connections"
          value={59}
          icon={Users}
          trend="+15%"
          subtitle="last 5 minutes"
        />
        <MetricsCard
          title="Total Messages"
          value="521"
          icon={Activity}
          trend="+23%"
          subtitle="messages sent"
        />
        <MetricsCard
          title="Network Load"
          value="20.8 Mbps"
          icon={Zap}
          subtitle="of 38 Mbps total"
        />
        <MetricsCard
          title="Active Rooms"
          value={4}
          icon={Network}
          subtitle="rooms online"
        />
      </div>

      <BandwidthChart />

      <Card>
        <CardHeader>
          <CardTitle>Room Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-sm text-muted-foreground">
                  <th className="text-left py-3 px-4 font-medium">Room Name</th>
                  <th className="text-left py-3 px-4 font-medium">Users</th>
                  <th className="text-left py-3 px-4 font-medium">Bandwidth</th>
                  <th className="text-left py-3 px-4 font-medium">Messages/s</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {roomStats.map((room, index) => (
                  <tr
                    key={room.name}
                    className="border-b last:border-0"
                    data-testid={`stats-row-${index}`}
                  >
                    <td className="py-3 px-4 font-medium">{room.name}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-muted-foreground" />
                        <span>{room.users}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-sm">{room.bandwidth}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <Activity className="w-3 h-3 text-muted-foreground" />
                        <span>{room.messages}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className="bg-chart-3 text-white">
                        {room.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
