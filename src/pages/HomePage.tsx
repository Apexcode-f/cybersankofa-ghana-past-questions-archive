import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, GraduationCap, ChevronRight, Clock } from 'lucide-react';
import { PAST_QUESTIONS } from '@/data/mockArchive';
export function HomePage() {
  const navigate = useNavigate();
  const latestReleases = useMemo(() => {
    // Take the last 3 items from the mock archive as "latest"
    return [...PAST_QUESTIONS].reverse().slice(0, 3);
  }, []);
  return (
    <AppLayout hideSidebar>
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24 space-y-6">
        <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
          Official 2024 Archive Updates
        </Badge>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto">
          Master Your Exams with <span className="text-primary">CyberSankofa</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Access a comprehensive digital library of JHS and SHS past questions. Designed to help Ghanaian students achieve academic excellence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="px-8 text-lg" asChild>
            <Link to="/browse/JHS">Explore JHS Archives</Link>
          </Button>
          <Button size="lg" variant="outline" className="px-8 text-lg" asChild>
            <Link to="/browse/SHS">Senior High Portal</Link>
          </Button>
        </div>
      </section>
      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
        <Card className="hover:shadow-lg transition-shadow border-2 border-primary/10">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Junior High School</CardTitle>
            <CardDescription>Comprehensive BECE past questions from 1990 to present.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {['Mathematics & Science', 'English & Social Studies', 'ICT & Vocational Skills'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" className="w-full group" asChild>
              <Link to="/browse/JHS">
                Enter JHS Library <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="hover:shadow-lg transition-shadow border-2 border-primary/10">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Senior High School</CardTitle>
            <CardDescription>WASSCE Elective and Core subjects prepared for your success.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {['Core & Elective Maths', 'General Science & Business', 'Arts & Vocational Studies'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" className="w-full group" asChild>
              <Link to="/browse/SHS">
                Enter SHS Library <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
      {/* Latest Updates Section */}
      <section className="bg-muted/50 rounded-2xl p-8 md:p-12 border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">Latest Archive Releases</h2>
            <p className="text-muted-foreground">Stay updated with the newest additions to our library.</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/browse/SHS">View All Updates</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestReleases.map((q) => (
            <div 
              key={q.id} 
              className="flex items-center gap-4 p-4 bg-background rounded-lg border hover:border-primary transition-colors cursor-pointer group"
              onClick={() => navigate(`/question/${q.id}`)}
            >
              <div className="p-2 bg-muted rounded-md group-hover:bg-primary/10 transition-colors">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm line-clamp-1">{q.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-[10px] h-4">{q.level}</Badge>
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