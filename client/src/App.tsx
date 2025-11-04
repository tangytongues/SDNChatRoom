import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SocketProvider, useSocket } from "@/hooks/useSocket";
import AppSidebar from "@/components/AppSidebar";
import ConnectionStatus from "@/components/ConnectionStatus";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Rooms from "@/pages/Rooms";
import Chat from "@/pages/Chat";
import Topology from "@/pages/Topology";
import Policies from "@/pages/Policies";
import Monitoring from "@/pages/Monitoring";
import NotFound from "@/pages/not-found";
import { logout } from "@/lib/auth";

function Router() {
  const [userId, setUserId] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [currentRoom, setCurrentRoom] = useState<string | null>(null);
  const [location, setLocation] = useLocation();
  const { isConnected } = useSocket();

  const handleLogin = (id: string, user: string) => {
    setUserId(id);
    setUsername(user);
    setLocation("/dashboard");
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
    setUserId(null);
    setUsername(null);
    setCurrentRoom(null);
    setLocation("/");
  };

  const handleJoinRoom = (roomId: string) => {
    setCurrentRoom(roomId);
    setLocation("/chat");
  };

  const handleLeaveRoom = () => {
    setCurrentRoom(null);
    setLocation("/rooms");
  };

  if (!username || !userId) {
    return <Login onLogin={handleLogin} />;
  }

  const sidebarStyle = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          currentPath={location}
          onNavigate={(path) => setLocation(path)}
          onLogout={handleLogout}
          username={username}
        />
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center justify-between p-4 border-b flex-shrink-0">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ConnectionStatus isConnected={isConnected} />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <Switch>
              <Route path="/dashboard" component={Dashboard} />
              <Route path="/rooms">
                <Rooms onJoinRoom={handleJoinRoom} />
              </Route>
              <Route path="/chat">
                {currentRoom && username && userId ? (
                  <Chat
                    roomId={currentRoom}
                    userId={userId}
                    username={username}
                    onLeave={handleLeaveRoom}
                  />
                ) : (
                  <div>Please select a room first</div>
                )}
              </Route>
              <Route path="/topology" component={Topology} />
              <Route path="/policies" component={Policies} />
              <Route path="/monitoring" component={Monitoring} />
              <Route path="/settings">
                <div className="space-y-4">
                  <h1 className="text-3xl font-bold">Settings</h1>
                  <p className="text-muted-foreground">
                    Application settings coming soon...
                  </p>
                </div>
              </Route>
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SocketProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </SocketProvider>
    </QueryClientProvider>
  );
}
