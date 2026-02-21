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
  TrendingUp,
  LayoutDashboard,
  Calendar,
  Trophy,
  ShieldAlert
} from 'lucide-react';
export function DashboardPage() {
  const userEmail = useAuthStore((s) => s.user?.email);
  const userName = useAuthStore((s) => s.user?.name);
  const savedQuestionIds = useAuthStore((s) => s.savedQuestions);
  const navigate = useNavigate();
  const savedQuestions = useMemo(() => {
    return PAST_QUESTIONS.filter((q) => savedQuestionIds?.includes(q.id));
  }, [savedQuestionIds]);
  const isAdmin = userEmail === 'admin@example.com';
  if (!userEmail) {
    return <Navigate to="/" replace />;
  }
  return (
    <AppLayout hideSidebar>
      <div className="space-y-8">
        <section className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold">
              <LayoutDashboard className="h-5 w-5" /> Student Workspace
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Sankofa, <span className="text-primary">{userName}</span>!
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Your personal academic repository is synchronized. You have {savedQuestions.length} saved papers.
            </p>
          </div>
          <div className="flex gap-4">
            <Button size="lg" asChild>
              <Link to="/browse/SHS">Continue Browsing</Link>
            </Button>
          </div>
        </section>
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
          <Card className="bg-card hover:bg-muted/30 cursor-pointer" onClick={() => navigate('/leaderboard')}>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2"><Trophy className="h-4 w-4 text-yellow-600" /> Current Rank</CardDescription>
              <CardTitle className="text-3xl">#42</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2"><TrendingUp className="h-4 w-4" /> Prep Score</CardDescription>
              <CardTitle className="text-3xl">82%</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Bookmark className="h-6 w-6 text-primary" /> Saved Archive
            </h2>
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
                          <span className="text-xs text-muted-foreground">{q.subject} • {q.year}</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border-2 border-dashed rounded-2xl bg-muted/20">
                <p className="text-muted-foreground">No saved papers yet.</p>
                <Button variant="link" asChild><Link to="/browse/JHS">Explore Archives</Link></Button>
              </div>
            )}
          </div>
          <div className="space-y-6">
            {isAdmin && (
              <Card className="border-primary bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-primary" /> Administrative Tools
                  </CardTitle>
                  <CardDescription>Qualified staff access detected.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" asChild>
                    <Link to="/admin">Open Admin Panel</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Milestone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">5</div>
                  <div>
                    <p className="text-sm font-bold">Day Streak!</p>
                    <p className="text-xs text-muted-foreground">Keep it up, you're on fire.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}