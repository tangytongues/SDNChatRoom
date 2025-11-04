import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import ChatInterface from "@/components/ChatInterface";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useSocket } from "@/hooks/useSocket";

interface Message {
  id: string;
  username: string;
  content: string;
  timestamp: Date;
  priority: "high" | "normal" | "low";
}

interface ChatProps {
  roomId: string;
  userId: string;
  username: string;
  onLeave: () => void;
}

export default function Chat({ roomId, userId, username, onLeave }: ChatProps) {
  const { socket } = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [roomName, setRoomName] = useState("Chat Room");
  const [userCount, setUserCount] = useState(0);
  const [bandwidthUsage, setbandwidthUsage] = useState(0);
  const [bandwidthLimit, setBandwidthLimit] = useState(10);
  const [isIsolated, setIsIsolated] = useState(true);

  const { data: room } = useQuery({
    queryKey: ["/api/rooms", roomId],
  });

  useEffect(() => {
    if (!socket || !roomId) return;

    socket.emit("join_room", { roomId, username });

    socket.on("room_joined", (data: any) => {
      setRoomName(data.room.name);
      setUserCount(data.room.userCount);
      setBandwidthLimit(data.room.bandwidthLimit);
      setIsIsolated(data.room.isIsolated === 1);
      setbandwidthUsage(data.metrics.bandwidthUsage);
      
      const msgs = data.messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
      setMessages(msgs);
    });

    socket.on("new_message", (message: any) => {
      setMessages((prev) => [
        ...prev,
        { ...message, timestamp: new Date(message.timestamp) },
      ]);
    });

    socket.on("user_joined", (data: any) => {
      setUserCount(data.userCount);
    });

    socket.on("user_left", (data: any) => {
      setUserCount(data.userCount);
    });

    socket.on("metrics_update", (data: any) => {
      setbandwidthUsage(data.bandwidthUsage);
    });

    socket.on("error", (error: any) => {
      console.error("Socket error:", error);
    });

    return () => {
      socket.emit("leave_room");
      socket.off("room_joined");
      socket.off("new_message");
      socket.off("user_joined");
      socket.off("user_left");
      socket.off("metrics_update");
      socket.off("error");
    };
  }, [socket, roomId, username]);

  const handleSendMessage = (content: string) => {
    if (!socket) return;

    socket.emit("send_message", {
      roomId,
      userId,
      username,
      content,
      priority: "normal",
    });
  };

  const handleLeave = () => {
    if (socket) {
      socket.emit("leave_room");
    }
    onLeave();
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLeave}
          data-testid="button-leave-room"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{roomName}</h1>
          <p className="text-sm text-muted-foreground">
            SDN-controlled communication
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ChatInterface
          roomName={roomName}
          userCount={userCount}
          currentUsername={username}
          bandwidthUsage={bandwidthUsage}
          bandwidthLimit={bandwidthLimit}
          isIsolated={isIsolated}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
}
