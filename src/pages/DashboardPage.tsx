import React, { useMemo } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/use-auth-store';
import { useArchiveStore } from '@/store/use-archive-store';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Bookmark,
  FileText,
  ChevronRight,
  TrendingUp,
  LayoutDashboard,
  Trophy,
  ShieldAlert,
  Zap
} from 'lucide-react';
export function DashboardPage() {
  const navigate = useNavigate();
  const userEmail = useAuthStore(s => s.user?.email);
  const userName = useAuthStore(s => s.user?.name);
  const savedQuestionIds = useAuthStore(useShallow(s => s.savedQuestions));
  const questions = useArchiveStore(useShallow(s => s.questions));
  const savedQuestions = useMemo(() => {
    return questions.filter((q) => savedQuestionIds?.includes(q.id));
  }, [savedQuestionIds, questions]);
  const isAdmin = userEmail === 'admin@example.com';
  if (!userEmail) {
    return <Navigate to="/" replace />;
  }
  const stats = [
    { label: 'Papers Accessed', value: '24', icon: FileText, color: 'text-blue-500' },
    { label: 'Saved Records', value: savedQuestions.length.toString(), icon: Bookmark, color: 'text-primary' },
    { label: 'Current Rank', value: '#42', icon: Trophy, color: 'text-yellow-600', link: '/leaderboard' },
    { label: 'Prep Score', value: '82%', icon: TrendingUp, color: 'text-green-500' },
  ];
  return (
    <AppLayout hideSidebar>
      <SEO title="Student Dashboard" noindex={true} />
      <div className="space-y-8">
        <section className="bg-primary/5 rounded-3xl p-8 border border-primary/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold">
              <LayoutDashboard className="h-5 w-5" /> Student Workspace
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Welcome back, <span className="text-primary">{userName}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Manage your saved examination papers and track your academic progress within the Franko Passco archive.
            </p>
          </div>
          <Button size="lg" asChild><Link to="/browse/SHS">Browse Archives</Link></Button>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="cursor-pointer hover:border-primary/30 transition-all" onClick={() => stat.link && navigate(stat.link)}>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2 font-bold uppercase text-[10px]">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} /> {stat.label}
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">{stat.value}</CardTitle>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2"><Bookmark className="h-6 w-6 text-primary" /> Personal Archive</h2>
            <div className="grid grid-cols-1 gap-4">
              {savedQuestions.length > 0 ? savedQuestions.map((q) => (
                <Card key={q.id} className="group hover:border-primary/50 cursor-pointer" onClick={() => navigate(`/question/${q.id}`)}>
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-bold group-hover:text-primary transition-colors">{q.title}</h4>
                        <span className="text-xs text-muted-foreground">{q.subject} • {q.year}</span>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              )) : (
                <div className="py-10 text-center border-dashed border-2 rounded-xl text-muted-foreground">
                  No saved records found in your personal library.
                </div>
              )}
            </div>
          </div>
          <div className="space-y-6">
            {isAdmin && (
              <Card className="border-primary bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2"><ShieldAlert className="h-5 w-5" /> Admin Control</CardTitle>
                </CardHeader>
                <CardContent><Button className="w-full" asChild><Link to="/admin">Manage Global Archive</Link></Button></CardContent>
              </Card>
            )}
            <Card className="bg-orange-50/20 border-orange-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Zap className="h-5 w-5 text-orange-500 fill-orange-500" /> Academic Milestone</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-orange-500 text-white rounded-lg flex items-center justify-center font-black text-lg">5</div>
                  <p className="font-bold">5-Day Study Streak!</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}