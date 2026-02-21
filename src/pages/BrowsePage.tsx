import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import { Search, FileText, Calendar, ArrowRight, BookOpen, X, Users, GraduationCap, Library } from 'lucide-react';
export function BrowsePage() {
  const { level } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const currentLevel = useMemo(() => {
    if (level === 'SHS') return 'SHS';
    if (level === 'NOVDEC') return 'NOVDEC';
    return 'JHS';
  }, [level]);
  const activeSubject = searchParams.get('subject');
  const filteredQuestions = useMemo(() => {
    return PAST_QUESTIONS.filter(q =>
      q.level === currentLevel &&
      (!activeSubject || q.subject === activeSubject) &&
      (q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
       q.subject.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [currentLevel, activeSubject, searchQuery]);
  const handleClearSearch = () => {
    setSearchQuery('');
  };
  const getPortalTitle = () => {
    if (currentLevel === 'NOVDEC') return 'Private Candidate (NOV/DEC)';
    if (currentLevel === 'SHS') return 'Senior High School';
    return 'Junior High School';
  };
  const getPortalIcon = () => {
    if (currentLevel === 'NOVDEC') return <Users className="h-5 w-5" />;
    if (currentLevel === 'SHS') return <Library className="h-5 w-5" />;
    return <GraduationCap className="h-5 w-5" />;
  };
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-sm px-1.5 uppercase font-bold text-[10px] tracking-widest bg-primary/5 flex items-center gap-1.5">
                {getPortalIcon()}
                {currentLevel === 'NOVDEC' ? 'Private Portal' : `${currentLevel} Portal`}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              {activeSubject ? activeSubject : getPortalTitle()}
            </h1>
            <p className="text-muted-foreground">
              Browsing {filteredQuestions.length} official {currentLevel} exam papers.
            </p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder={`Search ${currentLevel} titles or subjects...`}
              className="pl-10 pr-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-transparent"
                onClick={handleClearSearch}
              >
                <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
              </Button>
            )}
          </div>
        </div>
        {/* Results Grid */}
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuestions.map((q) => (
              <Card key={q.id} className="group hover:border-primary/50 transition-all hover:shadow-lg flex flex-col bg-card">
                <CardHeader className="space-y-3 flex-1">
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 bg-primary/5 rounded-lg group-hover:bg-primary/10 transition-colors">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant={q.difficulty === 'Hard' ? 'destructive' : q.difficulty === 'Medium' ? 'default' : 'secondary'} className="text-[10px] font-bold uppercase tracking-wider">
                      {q.difficulty}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {q.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground pt-3">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" />
                        {q.subject}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {q.year}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardFooter className="pt-2">
                  <Button className="w-full" onClick={() => navigate(`/question/${q.id}`)}>
                    Open Paper
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-6 border-2 border-dashed rounded-2xl bg-muted/20 border-muted-foreground/20">
            <div className="flex justify-center">
              <div className="p-6 bg-background rounded-full shadow-sm border">
                <Search className="h-10 w-10 text-muted-foreground/40" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight">No records found</h2>
              <p className="text-muted-foreground max-w-sm mx-auto">
                We couldn't find any questions matching your criteria in the {getPortalTitle()} archive.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline" onClick={handleClearSearch}>
                Reset Filters
              </Button>
              <Button variant="secondary" onClick={() => navigate(`/browse/${currentLevel}`)}>
                View Complete {currentLevel} Archive
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}