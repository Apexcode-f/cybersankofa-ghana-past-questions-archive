import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, ChevronRight, FileText, Trophy, Library } from 'lucide-react';
import { useArchiveStore } from '@/store/use-archive-store';
import { SEO } from '@/components/SEO';
export function HomePage() {
  const navigate = useNavigate();
  const questions = useArchiveStore(useShallow(s => s.questions));
  const latest = useMemo(() => questions.slice(0, 6), [questions]);
  return (
    <AppLayout hideSidebar>
      <SEO title="Home" />
      <section className="text-center py-16 space-y-6">
        <Badge variant="secondary" className="px-3 py-1 font-bold animate-pulse">Archive Systems Synchronized</Badge>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">Academic Excellence with <span className="text-primary">Franko Passco</span></h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Free access to thousands of BECE and WASSCE past questions with official marking schemes on the Franko Passco platform.</p>
        <div className="flex justify-center gap-4 pt-4">
          <Button size="lg" asChild><Link to="/browse/JHS">JHS Library</Link></Button>
          <Button size="lg" variant="outline" asChild><Link to="/browse/SHS">SHS Library</Link></Button>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <Card>
          <CardHeader>
            <BookOpen className="h-10 w-10 text-primary mb-2" />
            <CardTitle>BECE Portal</CardTitle>
            <CardDescription>Comprehensive JHS preparation with Franko Passco.</CardDescription>
          </CardHeader>
          <CardFooter><Button variant="ghost" className="w-full" asChild><Link to="/browse/JHS">Enter JHS <ChevronRight className="ml-2 h-4 w-4" /></Link></Button></CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <Library className="h-10 w-10 text-primary mb-2" />
            <CardTitle>WASSCE Portal</CardTitle>
            <CardDescription>Official SHS exam archives on Franko Passco.</CardDescription>
          </CardHeader>
          <CardFooter><Button variant="ghost" className="w-full" asChild><Link to="/browse/SHS">Enter SHS <ChevronRight className="ml-2 h-4 w-4" /></Link></Button></CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <Trophy className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Hall of Fame</CardTitle>
            <CardDescription>Top performing students ranking across Ghana.</CardDescription>
          </CardHeader>
          <CardFooter><Button variant="ghost" className="w-full" asChild><Link to="/leaderboard">View Rankings <ChevronRight className="ml-2 h-4 w-4" /></Link></Button></CardFooter>
        </Card>
      </div>
      <section className="bg-muted/30 rounded-2xl p-8 border">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2"><FileText className="h-6 w-6 text-primary" /> Recent Record Releases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latest.map((q) => (
            <div key={q.id} className="p-4 bg-background border rounded-xl hover:border-primary transition-all cursor-pointer flex items-center gap-4" onClick={() => navigate(`/question/${q.id}`)}>
              <FileText className="h-5 w-5 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm truncate">{q.title}</p>
                <div className="flex gap-2 mt-1"><Badge variant="outline" className="text-[8px]">{q.level}</Badge><span className="text-[10px]">{q.year}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}