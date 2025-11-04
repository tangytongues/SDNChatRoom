import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings } from "lucide-react";

interface PolicyConfig {
  bandwidthLimit: number;
  qosPriority: "high" | "medium" | "low";
  isolation: boolean;
}

interface PolicyConfigPanelProps {
  roomName?: string;
  initialConfig?: PolicyConfig;
  onApply: (config: PolicyConfig) => void;
}

export default function PolicyConfigPanel({ roomName, initialConfig, onApply }: PolicyConfigPanelProps) {
  const [config, setConfig] = useState<PolicyConfig>(
    initialConfig || {
      bandwidthLimit: 10,
      qosPriority: "medium",
      isolation: true,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(config);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          SDN Policy Configuration
        </CardTitle>
        {roomName && (
          <CardDescription>Configure network policies for {roomName}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="bandwidth" data-testid="label-bandwidth">
              Bandwidth Limit (Mbps)
            </Label>
            <Input
              id="bandwidth"
              data-testid="input-bandwidth"
              type="number"
              min="1"
              max="100"
              value={config.bandwidthLimit}
              onChange={(e) =>
                setConfig({ ...config, bandwidthLimit: parseInt(e.target.value) })
              }
            />
            <p className="text-xs text-muted-foreground">
              Maximum bandwidth allocated to this room
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="qos" data-testid="label-qos">
              QoS Priority
            </Label>
            <Select
              value={config.qosPriority}
              onValueChange={(value: "high" | "medium" | "low") =>
                setConfig({ ...config, qosPriority: value })
              }
            >
              <SelectTrigger id="qos" data-testid="select-qos">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high" data-testid="option-high">High Priority</SelectItem>
                <SelectItem value="medium" data-testid="option-medium">Medium Priority</SelectItem>
                <SelectItem value="low" data-testid="option-low">Low Priority</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Message delivery priority level
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="isolation" data-testid="label-isolation">
                Room Isolation
              </Label>
              <p className="text-xs text-muted-foreground">
                Enable network-level isolation for this room
              </p>
            </div>
            <Switch
              id="isolation"
              data-testid="switch-isolation"
              checked={config.isolation}
              onCheckedChange={(checked) =>
                setConfig({ ...config, isolation: checked })
              }
            />
          </div>

          <Button type="submit" className="w-full" data-testid="button-apply">
            Apply Policy
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
