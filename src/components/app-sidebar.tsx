import React from "react";
import { Link, useParams, useLocation, useSearchParams } from "react-router-dom";
import {
  BookOpen,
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
  const [searchParams] = useSearchParams();
  const currentLevel = level === "SHS" ? "SHS" : "JHS";
  const subjects = SUBJECTS[currentLevel];
  const activeSubject = searchParams.get('subject');
  return (
    <Sidebar variant="inset" className="border-r">
      <SidebarHeader className="p-4">
        <div className="flex flex-col gap-4">
          <div className="px-2">
            <h2 className="text-lg font-bold tracking-tight">Archive Browser</h2>
            <p className="text-xs text-muted-foreground uppercase font-semibold">
              Select Grade Level
            </p>
          </div>
          <div className="flex gap-2 p-1 bg-muted rounded-md">
            <Link
              to="/browse/JHS"
              className={`flex-1 text-center py-1.5 text-xs font-medium rounded transition-all ${currentLevel === 'JHS' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              JHS
            </Link>
            <Link
              to="/browse/SHS"
              className={`flex-1 text-center py-1.5 text-xs font-medium rounded transition-all ${currentLevel === 'SHS' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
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
              <SidebarMenuButton 
                asChild 
                tooltip="All Archives"
                isActive={!activeSubject}
              >
                <Link to={`/browse/${currentLevel}`}>
                  <LayoutGrid className="size-4" />
                  <span>All Records</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Filter by Subject</SidebarGroupLabel>
          <SidebarMenu>
            {subjects.map((sub) => {
              const isActive = activeSubject === sub;
              return (
                <SidebarMenuItem key={sub}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={isActive}
                    className={isActive ? "bg-accent text-accent-foreground font-medium" : ""}
                  >
                    <Link to={`/browse/${currentLevel}?subject=${encodeURIComponent(sub)}`}>
                      {subjectIconMap[sub] || <BookOpen className="size-4" />}
                      <span>{sub}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}