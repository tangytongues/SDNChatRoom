import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Users, Zap, Shield } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Message {
  id: string;
  username: string;
  content: string;
  timestamp: Date;
  priority: "high" | "normal" | "low";
}

interface ChatInterfaceProps {
  roomName: string;
  userCount: number;
  currentUsername: string;
  bandwidthUsage: number;
  bandwidthLimit: number;
  isIsolated: boolean;
  messages: Message[];
  onSendMessage: (content: string) => void;
}

export default function ChatInterface({
  roomName,
  userCount,
  currentUsername,
  bandwidthUsage,
  bandwidthLimit,
  isIsolated,
  messages,
  onSendMessage
}: ChatInterfaceProps) {
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage("");
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2">
            {roomName}
            {isIsolated && <Shield className="w-4 h-4 text-primary" />}
          </CardTitle>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span data-testid="chat-user-count">{userCount}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <Zap className="w-4 h-4 text-muted-foreground" />
              <span className="font-mono text-xs" data-testid="chat-bandwidth">
                {bandwidthUsage}/{bandwidthLimit} Mbps
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0 p-4">
        <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => {
              const isOwn = message.username === currentUsername;
              return (
                <div
                  key={message.id}
                  className={`flex gap-3 ${isOwn ? "flex-row-reverse" : ""}`}
                  data-testid={`message-${message.id}`}
                >
                  <Avatar className="w-8 h-8 flex-shrink-0">
                    <AvatarFallback className="text-xs">
                      {getInitials(message.username)}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`flex flex-col gap-1 max-w-xs ${isOwn ? "items-end" : ""}`}>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{message.username}</span>
                      {message.priority === "high" && (
                        <Badge className="h-4 px-1.5 text-xs bg-chart-3 text-white">
                          Priority
                        </Badge>
                      )}
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        isOwn
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm break-words">{message.content}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
        <form onSubmit={handleSend} className="flex gap-2 mt-4">
          <Input
            data-testid="input-message"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" size="icon" data-testid="button-send">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
