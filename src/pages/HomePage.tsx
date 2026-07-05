import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, ChevronRight, FileText, Trophy, Library, Sparkles } from 'lucide-react';
import { useArchiveStore } from '@/store/use-archive-store';
import { SEO } from '@/components/SEO';
import { motion } from 'framer-motion';
export function HomePage() {
  const navigate = useNavigate();
  const questions = useArchiveStore(useShallow(s => s.questions));
  const latest = useMemo(() => questions.slice(0, 6), [questions]);
  return (
    <AppLayout hideSidebar>
      <SEO title="Home" />
      <section className="text-center py-16 md:py-24 space-y-8 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="px-4 py-1.5 font-bold bg-primary/10 text-primary border-primary/20 rounded-full mb-6">
            <Sparkles className="h-3 w-3 mr-2" /> Official National Examination Repository
          </Badge>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-[1.1]">
            Ghana's Definitive <span className="text-primary bg-clip-text">Academic Archive</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed">
            Access the complete repository of BECE and WASSCE examination papers with official marking schemes for secondary education excellence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-10">
            <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95" asChild>
              <Link to="/browse/JHS">JHS Library (BECE)</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold rounded-xl border-2 transition-all hover:bg-secondary/50 active:scale-95" asChild>
              <Link to="/browse/SHS">SHS Library (WASSCE)</Link>
            </Button>
          </div>
        </motion.div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <Card className="h-full border-2 hover:border-primary/50 transition-all group overflow-hidden relative">
            <CardHeader className="relative z-10">
              <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold">BECE Portal</CardTitle>
              <CardDescription className="text-base">Targeted JHS preparation with curated subjects for the Basic Education Certificate Examination.</CardDescription>
            </CardHeader>
            <CardFooter className="relative z-10">
              <Button variant="ghost" className="w-full font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all" asChild>
                <Link to="/browse/JHS">Open JHS Archives <ChevronRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="h-full border-2 hover:border-primary/50 transition-all group overflow-hidden">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Library className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold">WASSCE Portal</CardTitle>
              <CardDescription className="text-base">Comprehensive high school exam archives covering core and elective subjects for senior students.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="ghost" className="w-full font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all" asChild>
                <Link to="/browse/SHS">Open SHS Archives <ChevronRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <Card className="h-full border-2 hover:border-primary/50 transition-all group overflow-hidden">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold">Hall of Fame</CardTitle>
              <CardDescription className="text-base">Celebrate academic excellence and track your national ranking against students across Ghana.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="ghost" className="w-full font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all" asChild>
                <Link to="/leaderboard">View National Standings <ChevronRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
      <section className="bg-muted/30 rounded-[2.5rem] p-10 border-2 border-primary/5 shadow-inner">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <h2 className="text-3xl font-black flex items-center gap-3"><FileText className="h-8 w-8 text-primary" /> Recent Record Releases</h2>
          <Button variant="link" className="font-bold text-primary p-0" asChild>
            <Link to="/browse/JHS">View all records <ChevronRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        {latest.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map((q, i) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 bg-background border-2 border-transparent rounded-2xl hover:border-primary/30 shadow-sm transition-all cursor-pointer flex items-center gap-5 group"
                onClick={() => navigate(`/question/${q.id}`)}
              >
                <div className="p-3 bg-secondary rounded-xl group-hover:bg-primary/10 transition-colors">
                  <FileText className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-base truncate group-hover:text-primary transition-colors">{q.title}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <Badge variant="outline" className="text-[9px] uppercase font-bold tracking-wider px-1.5 h-4">{q.level}</Badge>
                    <span className="text-[11px] font-bold text-muted-foreground">{q.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-muted-foreground font-medium italic border-2 border-dashed rounded-3xl">
            Initializing archives... Records will appear shortly.
          </div>
        )}
      </section>
    </AppLayout>
  );
}