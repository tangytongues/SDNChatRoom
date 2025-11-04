import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";

interface RoomConfig {
  name: string;
  bandwidthLimit: number;
  qosPriority: "high" | "medium" | "low";
  isolation: boolean;
}

interface CreateRoomDialogProps {
  onCreate: (config: RoomConfig) => void;
}

export default function CreateRoomDialog({ onCreate }: CreateRoomDialogProps) {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<RoomConfig>({
    name: "",
    bandwidthLimit: 10,
    qosPriority: "medium",
    isolation: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(config);
    setOpen(false);
    setConfig({
      name: "",
      bandwidthLimit: 10,
      qosPriority: "medium",
      isolation: true,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-create-room">
          <Plus className="w-4 h-4 mr-2" />
          Create Room
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Chat Room</DialogTitle>
          <DialogDescription>
            Configure SDN policies for the new room
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="room-name">Room Name</Label>
            <Input
              id="room-name"
              data-testid="input-room-name"
              placeholder="Enter room name"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bandwidth">Bandwidth Limit (Mbps)</Label>
            <Input
              id="bandwidth"
              data-testid="input-room-bandwidth"
              type="number"
              min="1"
              max="100"
              value={config.bandwidthLimit}
              onChange={(e) =>
                setConfig({ ...config, bandwidthLimit: parseInt(e.target.value) })
              }
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="qos">QoS Priority</Label>
            <Select
              value={config.qosPriority}
              onValueChange={(value: "high" | "medium" | "low") =>
                setConfig({ ...config, qosPriority: value })
              }
            >
              <SelectTrigger id="qos" data-testid="select-room-qos">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="low">Low Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="isolation">Room Isolation</Label>
            <Switch
              id="isolation"
              data-testid="switch-room-isolation"
              checked={config.isolation}
              onCheckedChange={(checked) =>
                setConfig({ ...config, isolation: checked })
              }
            />
          </div>
          <DialogFooter>
            <Button type="submit" data-testid="button-submit-room">
              Create Room
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
