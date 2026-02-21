import React, { useMemo } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/use-auth-store';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Bookmark, 
  Clock, 
  FileText, 
  ChevronRight, 
  Search, 
  TrendingUp,
  LayoutDashboard,
  Calendar
} from 'lucide-react';
export function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const savedQuestionIds = useAuthStore((s) => s.savedQuestions);
  const navigate = useNavigate();
  const savedQuestions = useMemo(() => {
    return PAST_QUESTIONS.filter((q) => savedQuestionIds.includes(q.id));
  }, [savedQuestionIds]);
  const recommendedPapers = useMemo(() => {
    // Basic logic: recommend papers from the most common level in saved questions, or SHS by default
    const levelCounts = savedQuestions.reduce((acc, q) => {
      acc[q.level] = (acc[q.level] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const topLevel = Object.entries(levelCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'SHS';
    return PAST_QUESTIONS.filter(q => q.level === topLevel && !savedQuestionIds.includes(q.id)).slice(0, 3);
  }, [savedQuestions, savedQuestionIds]);
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return (
    <AppLayout hideSidebar>
      <div className="space-y-8">
        {/* Welcome Section */}
        <section className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold">
              <LayoutDashboard className="h-5 w-5" /> Student Workspace
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Sankofa, <span className="text-primary">{user.name}</span>!
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Your personal academic repository is synchronized. You have {savedQuestions.length} saved papers across all academic levels.
            </p>
          </div>
          <div className="flex gap-4">
            <Button size="lg" asChild>
              <Link to="/browse/SHS">Continue Browsing</Link>
            </Button>
          </div>
        </section>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2"><FileText className="h-4 w-4" /> Papers Accessed</CardDescription>
              <CardTitle className="text-3xl">24</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2"><Bookmark className="h-4 w-4" /> Saved Records</CardDescription>
              <CardTitle className="text-3xl">{savedQuestions.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2"><TrendingUp className="h-4 w-4" /> Prep Score</CardDescription>
              <CardTitle className="text-3xl">82%</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2"><Calendar className="h-4 w-4" /> Days Active</CardDescription>
              <CardTitle className="text-3xl">12</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Saved Questions List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Bookmark className="h-6 w-6 text-primary" /> Your Saved Archive
              </h2>
            </div>
            {savedQuestions.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {savedQuestions.map((q) => (
                  <Card key={q.id} className="group hover:border-primary/50 transition-all cursor-pointer" onClick={() => navigate(`/question/${q.id}`)}>
                    <div className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold group-hover:text-primary transition-colors">{q.title}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <Badge variant="outline" className="text-[10px]">{q.level}</Badge>
                            <span className="text-xs text-muted-foreground">{q.subject} ��� {q.year}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border-2 border-dashed rounded-2xl bg-muted/20 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-background border shadow-sm mb-2">
                  <Bookmark className="h-6 w-6 text-muted-foreground/40" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold">No saved papers yet</h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    Start exploring the archive and save papers to build your personal study guide.
                  </p>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/browse/JHS">Browse JHS Library</Link>
                </Button>
              </div>
            )}
          </div>
          {/* Right Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recommended for You</CardTitle>
                <CardDescription>Based on your activity.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recommendedPapers.map((q) => (
                  <div 
                    key={q.id} 
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer border border-transparent hover:border-border transition-all"
                    onClick={() => navigate(`/question/${q.id}`)}
                  >
                    <div className="p-2 bg-primary/5 rounded mt-1">
                      <Clock className="h-3 w-3 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{q.title}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">{q.subject}</p>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" className="w-full text-xs" asChild>
                  <Link to="/browse/SHS">See More Suggestions</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-primary text-primary-foreground border-none">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="h-5 w-5" /> Need specific papers?
                </CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Request papers from our extended offline archive.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full font-bold">Request Document</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}