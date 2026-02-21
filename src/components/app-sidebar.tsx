import React from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { 
  BookOpen, 
  GraduationCap, 
  Calculator, 
  Beaker, 
  Languages, 
  Globe, 
  Cpu, 
  ScrollText,
  LayoutGrid
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { SUBJECTS } from "@/data/mockArchive";
const subjectIconMap: Record<string, React.ReactNode> = {
  "Mathematics": <Calculator className="size-4" />,
  "Elective Math": <Calculator className="size-4" />,
  "Science": <Beaker className="size-4" />,
  "Core Science": <Beaker className="size-4" />,
  "Physics": <Beaker className="size-4" />,
  "Chemistry": <Beaker className="size-4" />,
  "Biology": <Beaker className="size-4" />,
  "English": <Languages className="size-4" />,
  "English Language": <Languages className="size-4" />,
  "Social Studies": <Globe className="size-4" />,
  "ICT": <Cpu className="size-4" />,
  "Religious & Moral Education": <ScrollText className="size-4" />,
};
export function AppSidebar(): JSX.Element {
  const { level } = useParams();
  const currentLevel = level === "SHS" ? "SHS" : "JHS";
  const subjects = SUBJECTS[currentLevel];
  return (
    <Sidebar variant="inset" className="border-r">
      <SidebarHeader className="p-4">
        <div className="flex flex-col gap-4">
          <div className="px-2">
            <h2 className="text-lg font-bold tracking-tight">Archive Browser</h2>
            <p className="text-xs text-muted-foreground uppercase font-semibold">
              Filter by level & subject
            </p>
          </div>
          <div className="flex gap-2 p-1 bg-muted rounded-md">
            <Link 
              to="/browse/JHS" 
              className={`flex-1 text-center py-1.5 text-xs font-medium rounded ${currentLevel === 'JHS' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            >
              JHS
            </Link>
            <Link 
              to="/browse/SHS" 
              className={`flex-1 text-center py-1.5 text-xs font-medium rounded ${currentLevel === 'SHS' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            >
              SHS
            </Link>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Library Navigation</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="All Archives">
                <Link to={`/browse/${currentLevel}`}>
                  <LayoutGrid />
                  <span>All Records</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Subjects</SidebarGroupLabel>
          <SidebarMenu>
            {subjects.map((sub) => (
              <SidebarMenuItem key={sub}>
                <SidebarMenuButton asChild>
                  <Link to={`/browse/${currentLevel}?subject=${encodeURIComponent(sub)}`}>
                    {subjectIconMap[sub] || <BookOpen className="size-4" />}
                    <span>{sub}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}