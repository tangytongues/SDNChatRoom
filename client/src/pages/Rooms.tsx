import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import RoomCard from "@/components/RoomCard";
import CreateRoomDialog from "@/components/CreateRoomDialog";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Room {
  id: string;
  name: string;
  userCount: number;
  bandwidthLimit: number;
  qosPriority: "high" | "medium" | "low";
  isIsolated: number;
}

interface RoomsProps {
  onJoinRoom: (roomId: string) => void;
}

export default function Rooms({ onJoinRoom }: RoomsProps) {
  const { toast } = useToast();

  const { data: rooms = [], refetch } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });

  const handleCreateRoom = async (config: any) => {
    try {
      await apiRequest("POST", "/api/rooms", {
        name: config.name,
        bandwidthLimit: config.bandwidthLimit,
        qosPriority: config.qosPriority,
        isIsolated: config.isolation ? 1 : 0,
      });
      
      refetch();
      
      toast({
        title: "Room Created",
        description: `${config.name} has been created successfully.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create room. Please try again.",
      });
    }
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

      {rooms.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No rooms available. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              name={room.name}
              userCount={room.userCount || 0}
              bandwidthLimit={room.bandwidthLimit}
              bandwidthUsage={0}
              qosPriority={room.qosPriority}
              isIsolated={room.isIsolated === 1}
              onJoin={() => onJoinRoom(room.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
