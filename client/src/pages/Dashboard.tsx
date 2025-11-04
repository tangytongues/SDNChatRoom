import MetricsCard from "@/components/MetricsCard";
import NetworkTopology from "@/components/NetworkTopology";
import BandwidthChart from "@/components/BandwidthChart";
import { Users, Activity, Zap, Network } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">SDN Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Real-time network monitoring and control
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Active Connections"
          value={42}
          icon={Users}
          trend="+12%"
          subtitle="from last hour"
        />
        <MetricsCard
          title="Messages/Second"
          value="156"
          icon={Activity}
          trend="+8%"
          subtitle="current rate"
        />
        <MetricsCard
          title="Bandwidth Usage"
          value="2.4 Mbps"
          icon={Zap}
          subtitle="of 10 Mbps limit"
        />
        <MetricsCard title="Active Rooms" value={7} icon={Network} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NetworkTopology />
        <BandwidthChart />
      </div>
    </div>
  );
}
