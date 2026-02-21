import React, { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  BookOpen,
  Calculator,
  Beaker,
  Languages,
  Globe,
  Cpu,
  ScrollText,
  LayoutGrid,
  TrendingUp,
  Landmark,
  History,
  Map,
  Library,
  Briefcase,
  Wallet,
  Quote,
  Atom,
  FlaskConical,
  Dna,
  Users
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
  "Elective Mathematics": <Calculator className="size-4" />,
  "Science": <Beaker className="size-4" />,
  "Integrated Science": <Atom className="size-4" />,
  "Physics": <FlaskConical className="size-4" />,
  "Chemistry": <Beaker className="size-4" />,
  "Biology": <Dna className="size-4" />,
  "English": <Languages className="size-4" />,
  "English Language": <Languages className="size-4" />,
  "French": <Quote className="size-4" />,
  "Twi": <Quote className="size-4" />,
  "Social Studies": <Globe className="size-4" />,
  "Geography": <Map className="size-4" />,
  "History": <History className="size-4" />,
  "Government": <Landmark className="size-4" />,
  "Literature in English": <Library className="size-4" />,
  "Religious & Moral Education": <ScrollText className="size-4" />,
  "Economics": <TrendingUp className="size-4" />,
  "Principles of Business": <Briefcase className="size-4" />,
  "Business Administration": <Briefcase className="size-4" />,
  "Financial Accounting": <Wallet className="size-4" />,
  "ICT": <Cpu className="size-4" />,
};
export function AppSidebar(): JSX.Element {
  const { level } = useParams();
  const [searchParams] = useSearchParams();
  // Robust level detection
  const currentLevel = useMemo(() => {
    if (level === "SHS") return "SHS";
    if (level === "NOVDEC") return "NOVDEC";
    return "JHS";
  }, [level]);
  const subjects = SUBJECTS[currentLevel as keyof typeof SUBJECTS] || SUBJECTS.JHS;
  const activeSubject = searchParams.get('subject');
  return (
    <Sidebar variant="inset" className="border-r">
      <SidebarHeader className="p-4">
        <div className="flex flex-col gap-4">
          <div className="px-2">
            <h2 className="text-lg font-bold tracking-tight">Archive Browser</h2>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">
              Selected Examination Portal
            </p>
          </div>
          <div className="grid grid-cols-1 gap-1.5 p-1.5 bg-muted rounded-lg border">
            <Link
              to="/browse/JHS"
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${currentLevel === 'JHS' ? 'bg-background shadow-sm text-primary border border-primary/20' : 'text-muted-foreground hover:bg-background/50'}`}
            >
              <GraduationCap className="size-3.5" /> JHS (BECE)
            </Link>
            <Link
              to="/browse/SHS"
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${currentLevel === 'SHS' ? 'bg-background shadow-sm text-primary border border-primary/20' : 'text-muted-foreground hover:bg-background/50'}`}
            >
              <Library className="size-3.5" /> SHS (WASSCE)
            </Link>
            <Link
              to="/browse/NOVDEC"
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${currentLevel === 'NOVDEC' ? 'bg-background shadow-sm text-primary border border-primary/20' : 'text-muted-foreground hover:bg-background/50'}`}
            >
              <Users className="size-3.5" /> NOV/DEC (Private)
            </Link>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="overflow-y-auto">
        <SidebarGroup>
          <SidebarGroupLabel>Library Navigation</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip="All Archives"
                isActive={!activeSubject}
                className={!activeSubject ? "bg-primary/10 text-primary font-bold hover:bg-primary/20" : ""}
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
import { GraduationCap } from "lucide-react";