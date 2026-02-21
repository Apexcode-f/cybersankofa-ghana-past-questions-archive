import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import { Search, FileText, Calendar, ArrowRight, BookOpen, X, Users, GraduationCap, Library, MessageSquarePlus } from 'lucide-react';
import { toast } from 'sonner';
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
  const levelTotal = useMemo(() => {
    return PAST_QUESTIONS.filter(q => q.level === currentLevel).length;
  }, [currentLevel]);
  const filteredQuestions = useMemo(() => {
    return PAST_QUESTIONS.filter(q =>
      q.level === currentLevel &&
      (!activeSubject || q.subject === activeSubject) &&
      (q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
       q.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
       q.year.toString().includes(searchQuery))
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
    if (currentLevel === 'NOVDEC') return <Users className="h-4 w-4" />;
    if (currentLevel === 'SHS') return <Library className="h-4 w-4" />;
    return <GraduationCap className="h-4 w-4" />;
  };
  const handleSuggestPaper = () => {
    toast.info("Contribution Portal", {
      description: "We've logged your request. Our team will verify and upload the requested paper soon!",
    });
  };
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-sm px-1.5 uppercase font-bold text-[10px] tracking-widest bg-primary/5 flex items-center gap-1.5 py-0.5">
                {getPortalIcon()}
                {currentLevel === 'NOVDEC' ? 'Private Portal' : `${currentLevel} Portal`}
              </Badge>
              <Badge variant="secondary" className="rounded-sm px-1.5 text-[10px] font-medium bg-muted text-muted-foreground">
                Showing {filteredQuestions.length} of {levelTotal} papers
              </Badge>
            </div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              {activeSubject ? activeSubject : getPortalTitle()}
            </h1>
            <p className="text-muted-foreground text-sm max-w-md">
              Secure digital repository of official West African Examination Council records for {currentLevel} candidates.
            </p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder={`Search ${currentLevel} by title, subject, or year...`}
              className="pl-10 pr-10 h-11 bg-muted/30 border-primary/10 focus:border-primary/40 focus:ring-primary/20"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredQuestions.map((q) => (
              <Card key={q.id} className="group hover:border-primary/40 transition-all hover:shadow-md flex flex-col bg-card/50 backdrop-blur-sm">
                <CardHeader className="space-y-3 flex-1 pb-4">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-primary/5 rounded-md group-hover:bg-primary/10 transition-colors border border-primary/5">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <Badge 
                      variant={q.difficulty === 'Hard' ? 'destructive' : q.difficulty === 'Medium' ? 'default' : 'secondary'} 
                      className="text-[9px] font-black uppercase px-1.5 h-5"
                    >
                      {q.difficulty}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-md font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {q.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground mt-2 font-medium">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        {q.subject}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {q.year}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardFooter className="pt-0 pb-4">
                  <Button variant="outline" className="w-full h-9 text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all" onClick={() => navigate(`/question/${q.id}`)}>
                    Open Archive Record
                    <ArrowRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-6 border-2 border-dashed rounded-3xl bg-muted/10 border-muted-foreground/10">
            <div className="flex justify-center">
              <div className="p-6 bg-background rounded-full shadow-inner border border-primary/5">
                <Search className="h-12 w-12 text-muted-foreground/30" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight">Record Not Found</h2>
              <p className="text-muted-foreground max-w-sm mx-auto text-sm">
                We couldn't find any {currentLevel} papers matching "{searchQuery}" in our current digital index.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Button variant="outline" size="lg" onClick={handleClearSearch} className="font-bold">
                Reset All Filters
              </Button>
              <Button variant="default" size="lg" onClick={handleSuggestPaper} className="font-bold gap-2">
                <MessageSquarePlus className="h-4 w-4" /> Suggest Missing Paper
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}