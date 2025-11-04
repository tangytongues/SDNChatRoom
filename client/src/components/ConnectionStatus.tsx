import { Badge } from "@/components/ui/badge";

interface ConnectionStatusProps {
  isConnected: boolean;
}

export default function ConnectionStatus({ isConnected }: ConnectionStatusProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div
          className={`w-2 h-2 rounded-full ${
            isConnected ? "bg-chart-3" : "bg-muted-foreground"
          }`}
          data-testid="status-indicator"
        />
        {isConnected && (
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-chart-3 animate-ping opacity-75" />
        )}
      </div>
      <Badge
        variant={isConnected ? "default" : "secondary"}
        className={isConnected ? "bg-chart-3 hover:bg-chart-3" : ""}
        data-testid="status-badge"
      >
        {isConnected ? "Connected" : "Disconnected"}
      </Badge>
    </div>
  );
}
