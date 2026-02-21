import React, { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { GraduationCap, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { PAST_QUESTIONS } from "@/data/mockArchive";
interface HeaderProps {
  hideSidebar?: boolean;
  pathname: string;
}
function Header({ hideSidebar, pathname }: HeaderProps) {
  const currentLevel = useMemo(() => {
    // 1. Direct Browse Path detection
    if (pathname.includes('/browse/SHS')) return 'SHS';
    if (pathname.includes('/browse/NOVDEC')) return 'NOVDEC';
    if (pathname.includes('/browse/JHS')) return 'JHS';
    // 2. Question Detail detection
    if (pathname.startsWith('/question/')) {
      const qId = pathname.split('/').pop();
      const question = PAST_QUESTIONS.find(q => q.id === qId);
      if (question) return question.level;
    }
    return 'JHS';
  }, [pathname]);
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          {!hideSidebar && <SidebarTrigger className="md:hidden" />}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <GraduationCap className="h-6 w-6" />
            <span className="hidden sm:inline">CyberSankofa</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              to="/browse/JHS"
              className={cn(
                "transition-all hover:text-primary relative py-1",
                pathname.includes('/browse/JHS')
                  ? "text-foreground font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                  : "text-muted-foreground"
              )}
            >
              Junior High
            </Link>
            <Link
              to="/browse/SHS"
              className={cn(
                "transition-all hover:text-primary relative py-1",
                pathname.includes('/browse/SHS')
                  ? "text-foreground font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                  : "text-muted-foreground"
              )}
            >
              Senior High
            </Link>
            <Link
              to="/browse/NOVDEC"
              className={cn(
                "transition-all hover:text-primary relative py-1 flex items-center gap-1.5",
                pathname.includes('/browse/NOVDEC')
                  ? "text-foreground font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                  : "text-muted-foreground"
              )}
            >
              Private (NOV/DEC)
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <Button variant="ghost" size="icon" asChild title={`Search ${currentLevel} Archives`}>
            <Link to={`/browse/${currentLevel}`}>
              <Search className="h-5 w-5" />
            </Link>
          </Button>
          <Button className="hidden sm:flex items-center gap-2" variant="secondary">
            <ShieldCheck className="h-4 w-4" /> Student Login
          </Button>
        </div>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="border-t py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-lg text-primary">
              <GraduationCap className="h-5 w-5" />
              <span>CyberSankofa Digital Archive</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Ghana's premier digital archive for JHS and SHS past questions. Dedicated to ensuring every student has the tools to succeed in BECE and WASSCE.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/browse/JHS" className="hover:text-primary transition-colors">JHS Archives</Link></li>
              <li><Link to="/browse/SHS" className="hover:text-primary transition-colors">SHS Archives</Link></li>
              <li><Link to="/browse/NOVDEC" className="hover:text-primary transition-colors">Private NOV/DEC</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Copyright Info</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CyberSankofa. Education Empowerment for Ghana.
        </div>
      </div>
    </footer>
  );
}
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
  className?: string;
  hideSidebar?: boolean;
};
export function AppLayout({ children, container = true, className, hideSidebar = false }: AppLayoutProps): JSX.Element {
  const location = useLocation();
  const content = (
    <>
      <Header hideSidebar={hideSidebar} pathname={location.pathname} />
      <main className={cn(
        "flex-1",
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
      <div className="min-h-screen flex flex-col bg-background">
        {content}
      </div>
    );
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