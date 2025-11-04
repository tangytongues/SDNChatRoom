import { useState } from "react";
import ChatInterface from "@/components/ChatInterface";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface ChatProps {
  roomId: string;
  username: string;
  onLeave: () => void;
}

export default function Chat({ roomId, username, onLeave }: ChatProps) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      username: "Alice Johnson",
      content: "Hey everyone! How are the network policies working?",
      timestamp: new Date(Date.now() - 300000),
      priority: "normal" as const,
    },
    {
      id: "2",
      username: "Bob Smith",
      content: "Working great! The bandwidth allocation is smooth.",
      timestamp: new Date(Date.now() - 240000),
      priority: "normal" as const,
    },
    {
      id: "3",
      username: "Charlie Davis",
      content: "URGENT: Need to discuss the QoS settings",
      timestamp: new Date(Date.now() - 120000),
      priority: "high" as const,
    },
  ]);

  const handleSendMessage = (content: string) => {
    const newMessage = {
      id: String(Date.now()),
      username: username,
      content,
      timestamp: new Date(),
      priority: "normal" as const,
    };
    setMessages([...messages, newMessage]);
    console.log("Message sent:", content);
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onLeave}
          data-testid="button-leave-room"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Chat Room</h1>
          <p className="text-sm text-muted-foreground">
            SDN-controlled communication
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ChatInterface
          roomName="General Discussion"
          userCount={24}
          currentUsername={username}
          bandwidthUsage={6.2}
          bandwidthLimit={10}
          isIsolated={true}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
}
