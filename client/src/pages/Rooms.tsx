import { useState } from "react";
import RoomCard from "@/components/RoomCard";
import CreateRoomDialog from "@/components/CreateRoomDialog";

interface Room {
  id: string;
  name: string;
  userCount: number;
  bandwidthLimit: number;
  bandwidthUsage: number;
  qosPriority: "high" | "medium" | "low";
  isIsolated: boolean;
}

interface RoomsProps {
  onJoinRoom: (roomId: string) => void;
}

export default function Rooms({ onJoinRoom }: RoomsProps) {
  const [rooms, setRooms] = useState<Room[]>([
    {
      id: "1",
      name: "General Discussion",
      userCount: 24,
      bandwidthLimit: 10,
      bandwidthUsage: 6.2,
      qosPriority: "high",
      isIsolated: true,
    },
    {
      id: "2",
      name: "Technical Support",
      userCount: 8,
      bandwidthLimit: 5,
      bandwidthUsage: 1.8,
      qosPriority: "medium",
      isIsolated: true,
    },
    {
      id: "3",
      name: "Random Chat",
      userCount: 15,
      bandwidthLimit: 8,
      bandwidthUsage: 4.5,
      qosPriority: "low",
      isIsolated: false,
    },
    {
      id: "4",
      name: "Development Team",
      userCount: 12,
      bandwidthLimit: 15,
      bandwidthUsage: 8.3,
      qosPriority: "high",
      isIsolated: true,
    },
  ]);

  const handleCreateRoom = (config: any) => {
    const newRoom: Room = {
      id: String(Date.now()),
      name: config.name,
      userCount: 0,
      bandwidthLimit: config.bandwidthLimit,
      bandwidthUsage: 0,
      qosPriority: config.qosPriority,
      isIsolated: config.isolation,
    };
    setRooms([...rooms, newRoom]);
    console.log("Room created:", newRoom);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Chat Rooms</h1>
          <p className="text-muted-foreground mt-1">
            Join or create SDN-controlled chat rooms
          </p>
        </div>
        <CreateRoomDialog onCreate={handleCreateRoom} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            name={room.name}
            userCount={room.userCount}
            bandwidthLimit={room.bandwidthLimit}
            bandwidthUsage={room.bandwidthUsage}
            qosPriority={room.qosPriority}
            isIsolated={room.isIsolated}
            onJoin={() => onJoinRoom(room.id)}
          />
        ))}
      </div>
    </div>
  );
}
