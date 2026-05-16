import React, { useMemo, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useShallow } from 'zustand/react/shallow';
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { GraduationCap, Search, ShieldCheck, LogOut, LayoutDashboard, Trophy, Settings, Menu, Library, Users, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LoginDialog } from "@/components/auth/LoginDialog";
import { useAuthStore } from "@/store/use-auth-store";
import { useArchiveStore } from "@/store/use-archive-store";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
interface HeaderProps {
  hideSidebar?: boolean;
  pathname: string;
}
const Header = ({ hideSidebar, pathname }: HeaderProps) => {
  const user = useAuthStore(useShallow(s => s.user));
  const logout = useAuthStore(s => s.logout);
  const questions = useArchiveStore(useShallow(s => s.questions));
  const navigate = useNavigate();
  const userEmail = user?.email;
  const userName = user?.name || userEmail?.split('@')[0] || "Student";
  const userInitials = userName.trim().slice(0, 2).toUpperCase() || "U";
  const currentLevel = useMemo(() => {
    if (pathname.includes('/browse/SHS')) return 'SHS';
    if (pathname.includes('/browse/NOVDEC')) return 'NOVDEC';
    if (pathname.includes('/browse/JHS')) return 'JHS';
    const questionMatch = pathname.match(/\/question\/([^/]+)/);
    if (questionMatch) {
      const qId = questionMatch[1];
      const question = questions.find(q => q.id === qId);
      if (question) return question.level;
    }
    return 'JHS';
  }, [pathname, questions]);
  const isAdmin = userEmail === 'admin@example.com';
  const navLinks = [
    { name: "JHS", path: "/browse/JHS", icon: GraduationCap },
    { name: "SHS", path: "/browse/SHS", icon: Library },
    { name: "Private Portal", path: "/browse/NOVDEC", icon: Users },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
  ];
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md transition-all duration-300 supports-[backdrop-filter]:bg-background/60 print:hidden mb-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 md:gap-8">
          {!hideSidebar && (
            <SidebarTrigger className="shrink-0 md:hidden text-slate-600 hover:text-primary">
              <Menu className="h-5 w-5" />
            </SidebarTrigger>
          )}
          <Link to="/" className="flex items-center gap-2 font-black text-xl tracking-tighter text-primary shrink-0 transition-transform active:scale-95">
            <GraduationCap className="h-6 w-6" />
            <span className="hidden sm:inline-block font-sans">CyberSankofa</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
            {navLinks.map((link) => {
              const isActive = pathname === link.path || pathname.startsWith(link.path + '/');
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "transition-all hover:text-primary relative py-1 flex items-center gap-1.5 whitespace-nowrap",
                    isActive
                      ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                      : "text-muted-foreground"
                  )}
                >
                  <link.icon className="h-4 w-4 hidden xl:block" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <Button variant="ghost" size="icon" asChild title={`Search ${currentLevel} Archives`} className="transition-colors">
            <Link to={`/browse/${currentLevel}`}>
              <Search className="h-5 w-5" />
            </Link>
          </Button>
          {userEmail ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full group">
                  <Avatar className="h-9 w-9 border-2 border-primary/20 group-hover:border-primary transition-all duration-200">
                    <AvatarFallback className={cn(
                      "text-xs font-bold uppercase",
                      isAdmin ? "bg-amber-100 text-amber-700" : "bg-primary/5 text-primary"
                    )}>
                      {isAdmin ? <ShieldAlert className="h-4 w-4" /> : userInitials}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium leading-none truncate">{userName}</p>
                      {isAdmin && <Badge className="text-[9px] h-4 px-1 bg-amber-500 text-white border-none">Admin</Badge>}
                    </div>
                    <p className="text-xs leading-none text-muted-foreground truncate">{userEmail}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/dashboard')} className="cursor-pointer">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/leaderboard')} className="cursor-pointer">
                  <Trophy className="mr-2 h-4 w-4" />
                  <span>Rankings</span>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem onClick={() => navigate('/admin')} className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4 text-amber-600" />
                    <span className="text-amber-600 font-medium">Archive Management</span>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => logout()} className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <LoginDialog>
              <Button className="flex items-center gap-2 h-9 px-3 sm:px-4 transition-all hover:shadow-md" variant="secondary">
                <ShieldCheck className="h-4 w-4" />
                <span className="hidden xs:inline">Student Login</span>
                <span className="xs:hidden">Login</span>
              </Button>
            </LoginDialog>
          )}
        </div>
      </div>
    </header>
  );
};
const Footer = () => {
  return (
    <footer className="border-t py-12 bg-muted/30 print:hidden mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg text-primary">
              <GraduationCap className="h-5 w-5" />
              <span>CyberSankofa</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Ghana's premier digital archive for JHS and SHS past questions. Empowering every student with the tools for academic excellence.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-foreground">Library</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/browse/JHS" className="hover:text-primary transition-colors min-h-[32px] flex items-center">JHS Archives</Link></li>
              <li><Link to="/browse/SHS" className="hover:text-primary transition-colors min-h-[32px] flex items-center">SHS Archives</Link></li>
              <li><Link to="/browse/NOVDEC" className="hover:text-primary transition-colors min-h-[32px] flex items-center">Private Portal</Link></li>
              <li><Link to="/leaderboard" className="hover:text-primary transition-colors min-h-[32px] flex items-center">Rankings</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-foreground">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/dashboard" className="hover:text-primary transition-colors min-h-[32px] flex items-center">Workspace</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors min-h-[32px] flex items-center">Terms of Use</a></li>
              <li><a href="#" className="hover:text-primary transition-colors min-h-[32px] flex items-center">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CyberSankofa. Education Empowerment for Ghana.
        </div>
      </div>
    </footer>
  );
};
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
  className?: string;
  hideSidebar?: boolean;
};
export function AppLayout({ children, container = true, className, hideSidebar = false }: AppLayoutProps): JSX.Element {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);
  const content = (
    <>
      <Header hideSidebar={hideSidebar} pathname={location.pathname} />
      <main className={cn(
        "flex-1 print:p-0 min-h-[calc(100vh-64px-300px)]",
        container && "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12",
        className
      )}>
        {children}
      </main>
      <Footer />
    </>
  );
  if (hideSidebar) {
    return (
      <div className="min-h-screen flex flex-col bg-background print:bg-white transition-colors duration-300">
        {content}
      </div>
    );
  }
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="bg-background flex flex-col min-h-screen print:bg-white print:block overflow-x-hidden transition-colors duration-300">
        {content}
      </SidebarInset>
    </SidebarProvider>
  );
}