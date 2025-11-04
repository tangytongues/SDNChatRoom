import NetworkTopology from "@/components/NetworkTopology";

export default function Topology() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Network Topology</h1>
        <p className="text-muted-foreground mt-1">
          Visualize the SDN architecture and data flow
        </p>
      </div>

      <NetworkTopology />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg border bg-card">
          <h3 className="font-semibold mb-3">Architecture Components</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">Browser:</strong> Client-side
                WebSocket connection via Socket.io
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">Chat Server:</strong> Node.js
                server handling real-time communication
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">SDN Controller:</strong>{" "}
                Policy enforcement and traffic management
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">Hosts:</strong> End-user
                devices with isolated room access
              </span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-lg border bg-card">
          <h3 className="font-semibold mb-3">SDN Features</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">Bandwidth Control:</strong>{" "}
                Dynamic allocation per room
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">QoS Policies:</strong> Priority
                queuing for messages
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">Room Isolation:</strong>{" "}
                Network-level security
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-medium">•</span>
              <span>
                <strong className="text-foreground">Real-time Monitoring:</strong>{" "}
                Live traffic statistics
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
