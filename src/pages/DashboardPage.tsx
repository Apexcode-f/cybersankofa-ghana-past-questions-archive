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
  const userEmail = useAuthStore((s) => s.user?.email);
  const userName = useAuthStore((s) => s.user?.name);
  const savedQuestionIds = useAuthStore(useShallow((s) => s.savedQuestions));
  const questions = useArchiveStore(useShallow((s) => s.questions));
  const savedQuestions = useMemo(() => {
    return questions.filter((q) => savedQuestionIds?.includes(q.id));
  }, [savedQuestionIds, questions]);
  const isAdmin = userEmail === 'admin@example.com';
  if (!userEmail) {
    return <Navigate to="/" replace />;
  }
  const stats = [
    { label: 'Papers Accessed', value: '24', icon: FileText, color: 'text-blue-500', bg: 'hover:border-blue-500/30' },
    { label: 'Saved Records', value: savedQuestions.length, icon: Bookmark, color: 'text-primary', bg: 'hover:border-primary/30' },
    { label: 'Current Rank', value: '#42', icon: Trophy, color: 'text-yellow-600', link: '/leaderboard', bg: 'hover:border-yellow-600/30' },
    { label: 'Prep Score', value: '82%', icon: TrendingUp, color: 'text-green-500', bg: 'hover:border-green-500/30' },
  ];
  return (
    <AppLayout hideSidebar>
      <SEO 
        title="Student Dashboard" 
        description="Manage your saved records, track your academic progress, and access your personal archive on CyberSankofa."
        noindex={true}
      />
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
            <Button size="lg" asChild className="shadow-lg shadow-primary/20">
              <Link to="/browse/SHS">Continue Browsing</Link>
            </Button>
          </div>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className={`bg-card transition-all cursor-pointer border-2 border-transparent ${stat.bg}`}
                onClick={() => stat.link && navigate(stat.link)}
              >
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2 font-bold uppercase tracking-wider text-[10px]">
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
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Bookmark className="h-6 w-6 text-primary" /> Saved Archive
            </h2>
            {savedQuestions.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {savedQuestions.map((q) => (
                  <Card
                    key={q.id}
                    className="group hover:border-primary/50 transition-all cursor-pointer overflow-hidden"
                    onClick={() => navigate(`/question/${q.id}`)}
                  >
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
              <Card className="border-primary bg-primary/5 shadow-sm overflow-hidden">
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
            <Card className="border-orange-200 bg-orange-50/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5 text-orange-500 fill-orange-500" /> Recent Milestone
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 bg-orange-500 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-orange-500/20 rotate-3">
                    5
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-lg leading-none">5-Day Streak!</p>
                    <p className="text-sm text-muted-foreground">Consistency is the key to BECE/WASSCE success.</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                    <span>Next Reward: Silver Badge</span>
                    <span>75%</span>
                  </div>
                  <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 w-[75%]" />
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