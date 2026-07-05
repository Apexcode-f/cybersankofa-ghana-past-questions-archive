import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { GraduationCap, LogOut, LayoutDashboard, Settings, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LoginDialog } from "@/components/auth/LoginDialog";
import { useAuthStore } from "@/store/use-auth-store";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
const Header = ({ showTrigger }: { showTrigger: boolean }) => {
  const userEmail = useAuthStore(s => s.user?.email);
  const userName = useAuthStore(s => s.user?.name) || "Student";
  const logout = useAuthStore(s => s.logout);
  const navigate = useNavigate();
  const isAdmin = userEmail === 'admin@example.com';
  const initials = userName.slice(0, 2).toUpperCase();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md h-16 flex items-center print:hidden">
      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showTrigger && (
            <SidebarTrigger className="md:hidden">
              <Menu className="h-5 w-5" />
            </SidebarTrigger>
          )}
          <Link to="/" className="flex items-center gap-2 font-black text-xl text-primary">
            <GraduationCap className="h-6 w-6" /> <span>Franko Passco</span>
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {userEmail ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{initials}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col">
                    <p className="text-sm font-medium">{userName}</p>
                    <p className="text-xs text-muted-foreground">{userEmail}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem onClick={() => navigate('/admin')}>
                    <Settings className="mr-2 h-4 w-4" /> Admin
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <LoginDialog><Button variant="secondary" size="sm">Login</Button></LoginDialog>
          )}
        </div>
      </div>
    </header>
  );
};
export function AppLayout({ children, hideSidebar = false }: { children: React.ReactNode, hideSidebar?: boolean }) {
  const location = useLocation();
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#020617' : '#3b82f6');
  }, [location.pathname]);
  const content = (
    <>
      <Header showTrigger={!hideSidebar} />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full min-h-[calc(100vh-64px)]">
        {children}
      </main>
      <footer className="border-t py-8 bg-muted/20 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Franko Passco. Ghana Academic Archive.
      </footer>
    </>
  );
  if (hideSidebar) {
    return <div className="min-h-screen flex flex-col bg-background">{content}</div>;
  }
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="bg-background flex flex-col min-h-screen">
        {content}
      </SidebarInset>
    </SidebarProvider>
  );
}