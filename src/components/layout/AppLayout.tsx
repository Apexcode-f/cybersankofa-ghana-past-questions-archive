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
    <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur-xl h-16 flex items-center print:hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showTrigger && (
            <SidebarTrigger className="md:hidden">
              <Menu className="h-6 w-6 text-foreground/80" />
            </SidebarTrigger>
          )}
          <Link to="/" className="flex items-center gap-2.5 font-black text-2xl tracking-tighter text-primary group">
            <div className="bg-primary text-primary-foreground p-1 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="hidden sm:inline">Franko Passco</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle className="hover:bg-accent/50" />
          {userEmail ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 border border-border/50 hover:bg-accent transition-colors shadow-sm">
                  <Avatar className="h-full w-full">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-black">{initials}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 p-2 rounded-xl shadow-2xl">
                <DropdownMenuLabel className="font-normal p-3">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-bold leading-none">{userName}</p>
                    <p className="text-xs font-medium text-muted-foreground">{userEmail}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="mx-2" />
                <DropdownMenuItem className="p-3 cursor-pointer rounded-lg font-medium" onClick={() => navigate('/dashboard')}>
                  <LayoutDashboard className="mr-3 h-4 w-4" /> Student Workspace
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem className="p-3 cursor-pointer rounded-lg font-medium text-primary bg-primary/5" onClick={() => navigate('/admin')}>
                    <Settings className="mr-3 h-4 w-4" /> Admin Control
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator className="mx-2" />
                <DropdownMenuItem onClick={logout} className="p-3 cursor-pointer rounded-lg font-bold text-destructive hover:bg-destructive/10">
                  <LogOut className="mr-3 h-4 w-4" /> Log out Account
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <LoginDialog>
              <Button size="sm" className="font-bold h-10 px-6 rounded-xl shadow-lg shadow-primary/10">
                Sign In
              </Button>
            </LoginDialog>
          )}
        </div>
      </div>
    </header>
  );
};
export function AppLayout({ children, hideSidebar = false }: { children: React.ReactNode, hideSidebar?: boolean }) {
  const location = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains('dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#020617' : '#3b82f6');
    // Smooth scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);
  const mainContent = (
    <>
      <Header showTrigger={!hideSidebar} />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 w-full min-h-[calc(100vh-64px-100px)]">
        {children}
      </main>
      <footer className="border-t py-12 bg-muted/20 print:hidden">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-primary font-black text-xl grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
            <GraduationCap className="h-6 w-6" /> Franko Passco
          </div>
          <p className="text-sm text-muted-foreground font-medium">
            © {new Date().getFullYear()} Franko Passco. Ghana National Academic Archive System.
          </p>
          <div className="flex justify-center gap-6 pt-4 text-xs font-bold text-muted-foreground/60">
            <Link to="/" className="hover:text-primary">Terms of Service</Link>
            <Link to="/" className="hover:text-primary">Academic Integrity</Link>
            <Link to="/" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </>
  );
  if (hideSidebar) {
    return (
      <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20 selection:text-primary">
        {mainContent}
      </div>
    );
  }
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="bg-background flex flex-col min-h-screen font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden">
        {mainContent}
      </SidebarInset>
    </SidebarProvider>
  );
}