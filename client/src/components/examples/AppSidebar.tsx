import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from '../AppSidebar';

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          currentPath="/dashboard"
          onNavigate={(path) => console.log('Navigate to:', path)}
          onLogout={() => console.log('Logout clicked')}
          username="admin@sdn"
        />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold">Main Content Area</h1>
          <p className="text-muted-foreground mt-2">
            This is where the main content would be displayed
          </p>
        </main>
      </div>
    </SidebarProvider>
  );
}
