import React from "react";
import { Link, useLocation } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { GraduationCap, BookOpen, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
  className?: string;
  hideSidebar?: boolean;
};
export function AppLayout({ children, container = true, className, hideSidebar = false }: AppLayoutProps): JSX.Element {
  const location = useLocation();
  const Header = () => (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          {!hideSidebar && <SidebarTrigger className="md:hidden" />}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <GraduationCap className="h-6 w-6" />
            <span>CyberSankofa</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/browse/JHS" className={cn("transition-colors hover:text-primary", location.pathname.includes('/JHS') ? "text-foreground" : "text-muted-foreground")}>Junior High</Link>
            <Link to="/browse/SHS" className={cn("transition-colors hover:text-primary", location.pathname.includes('/SHS') ? "text-foreground" : "text-muted-foreground")}>Senior High</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/browse/JHS">
              <Search className="h-5 w-5" />
            </Link>
          </Button>
          <Button className="hidden sm:flex">Login</Button>
        </div>
      </div>
    </header>
  );
  const Footer = () => (
    <footer className="border-t py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg text-primary">
              <GraduationCap className="h-5 w-5" />
              <span>CyberSankofa</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Ghana's premier digital archive for JHS and SHS past questions. Empowerment through accessibility.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/browse/JHS" className="hover:text-primary transition-colors">JHS Archives</Link></li>
              <li><Link to="/browse/SHS" className="hover:text-primary transition-colors">SHS Archives</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Exam Tips</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>info@cybersankofa.gh</li>
              <li>Accra, Ghana</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CyberSankofa. All rights reserved.
        </div>
      </div>
    </footer>
  );
  if (hideSidebar) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className={cn("flex-1", container && "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12", className)}>
          {children}
        </main>
        <Footer />
      </div>
    );
  }
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="bg-background">
        <Header />
        <main className={cn("flex-1", container && "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12", className)}>
          {children}
        </main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}