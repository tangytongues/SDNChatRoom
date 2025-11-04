import MetricsCard from '../MetricsCard';
import { Users, Activity, Zap, Network } from 'lucide-react';

export default function MetricsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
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
      <MetricsCard
        title="Active Rooms"
        value={7}
        icon={Network}
      />
    </div>
  );
}
