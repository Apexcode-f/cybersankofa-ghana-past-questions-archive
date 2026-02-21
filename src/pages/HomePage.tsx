import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, GraduationCap, ChevronRight, Clock, Users, FileText } from 'lucide-react';
import { PAST_QUESTIONS } from '@/data/mockArchive';
export function HomePage() {
  const navigate = useNavigate();
  const latestReleases = useMemo(() => {
    // Take the last 6 items from the expanded mock archive as "latest"
    return [...PAST_QUESTIONS].reverse().slice(0, 6);
  }, []);
  return (
    <AppLayout hideSidebar>
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24 space-y-6">
        <Badge variant="secondary" className="px-3 py-1 text-sm font-medium border-primary/20">
          Official 2024 NOV/DEC Archive Now Live
        </Badge>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-5xl mx-auto">
          Academic Excellence Starts with <span className="text-primary">CyberSankofa</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          The ultimate digital repository for Ghanaian JHS, SHS, and Private Candidate past questions. Simplified navigation for better exam preparation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="px-8 text-lg" asChild>
            <Link to="/browse/JHS">JHS Library</Link>
          </Button>
          <Button size="lg" variant="secondary" className="px-8 text-lg" asChild>
            <Link to="/browse/SHS">SHS Library</Link>
          </Button>
          <Button size="lg" variant="outline" className="px-8 text-lg border-2" asChild>
            <Link to="/browse/NOVDEC">Private Candidate Portal</Link>
          </Button>
        </div>
      </section>
      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
        <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-primary/5">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">JHS Portal</CardTitle>
            <CardDescription>Official BECE papers for Junior High students.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {['Core Subjects', 'ICT & Vocational', 'Pre-Tech Skills'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" className="w-full group" asChild>
              <Link to="/browse/JHS">
                Enter JHS <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-primary/5">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">SHS Portal</CardTitle>
            <CardDescription>Standard WASSCE school candidate repository.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {['Science & Arts', 'Business & Core', 'Home Economics'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" className="w-full group" asChild>
              <Link to="/browse/SHS">
                Enter SHS <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-primary/5">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Private Portal</CardTitle>
            <CardDescription>NOV/DEC private candidate specialist archive.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {['NOV/DEC Core', 'Private Electives', 'Adult Education'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" className="w-full group" asChild>
              <Link to="/browse/NOVDEC">
                Enter Private <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
      {/* Latest Updates Section */}
      <section className="bg-muted/30 rounded-2xl p-8 md:p-12 border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" /> Latest Archive Releases
            </h2>
            <p className="text-muted-foreground">Fresh updates across all academic portals.</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/browse/NOVDEC">View All Updates</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latestReleases.map((q) => (
            <div
              key={q.id}
              className="flex items-center gap-4 p-4 bg-background rounded-lg border hover:border-primary/50 transition-all cursor-pointer group hover:shadow-sm"
              onClick={() => navigate(`/question/${q.id}`)}
            >
              <div className="p-2 bg-muted rounded-md group-hover:bg-primary/10 transition-colors">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{q.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-[9px] h-4 px-1 leading-none">
                    {q.level === 'NOVDEC' ? 'PRIVATE' : q.level}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">{q.year} Release</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}