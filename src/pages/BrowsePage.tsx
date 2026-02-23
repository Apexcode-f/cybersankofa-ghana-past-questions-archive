import React, { useState, useMemo, useRef } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import {
  Search, FileText, Calendar, ArrowRight, BookOpen, X,
  Users, GraduationCap, Library, MessageSquarePlus, SortDesc, SortAsc
} from 'lucide-react';
import { toast } from 'sonner';
export function BrowsePage() {
  const { level } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const currentLevel = useMemo(() => {
    if (level === 'SHS') return 'SHS';
    if (level === 'NOVDEC') return 'NOVDEC';
    return 'JHS';
  }, [level]);
  const activeSubject = searchParams.get('subject');
  const filteredQuestions = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    const results = PAST_QUESTIONS.filter(q => {
      const matchLevel = q.level === currentLevel;
      const matchSubject = !activeSubject || q.subject === activeSubject;
      if (!trimmedQuery) return matchLevel && matchSubject;
      const qTitle = q.title.toLowerCase();
      const qSubject = q.subject.toLowerCase();
      const qYear = q.year.toString();
      const isRME = (trimmedQuery === 'rme') && (qSubject.includes('religious') || qSubject.includes('rme'));
      const isICT = (trimmedQuery === 'ict') && (qSubject.includes('information') || qSubject.includes('ict'));
      const isBECE = (trimmedQuery === 'bece') && (q.level === 'JHS' || q.title.toLowerCase().includes('bece'));
      const isWASSCE = (trimmedQuery === 'wassce') && (q.level === 'SHS' || q.title.toLowerCase().includes('wassce'));
      const isP1 = (trimmedQuery === 'p1') && q.title.toLowerCase().includes('p1');
      const isP2 = (trimmedQuery === 'p2') && q.title.toLowerCase().includes('p2');

      const matchQuery = qTitle.includes(trimmedQuery) ||
                         qSubject.includes(trimmedQuery) ||
                         qYear.includes(trimmedQuery) ||
                         isRME || isICT || isBECE || isWASSCE || isP1 || isP2;
      return matchLevel && matchSubject && matchQuery;
    });
    return [...results].sort((a, b) =>
      sortOrder === 'desc' ? b.year - a.year : a.year - b.year
    );
  }, [currentLevel, activeSubject, searchQuery, sortOrder]);
  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };
  const getPaperTypeTag = (title: string) => {
    if (title.includes('P1') || title.includes('Paper 1')) return 'P1';
    if (title.includes('P2') || title.includes('Paper 2')) return 'P2';
    return null;
  };
  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-sm px-1.5 uppercase font-bold text-[10px] tracking-widest bg-primary/5 flex items-center gap-1.5 py-0.5">
                {currentLevel === 'SHS' ? <Library className="h-4 w-4" /> : currentLevel === 'NOVDEC' ? <Users className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
                {currentLevel === 'JHS' ? 'BECE' : currentLevel === 'SHS' ? 'WASSCE' : 'Private'} Portal
              </Badge>
              <Badge variant="secondary" className="rounded-sm px-1.5 text-[10px] font-medium bg-muted text-muted-foreground">
                {filteredQuestions.length} Records Found
              </Badge>
            </div>
            <h1 className="text-3xl font-black tracking-tight">
              {activeSubject ? activeSubject : (currentLevel === 'NOVDEC' ? 'Private Candidate (NOV/DEC)' : currentLevel === 'SHS' ? 'Senior High School' : 'Junior High School')}
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                ref={searchInputRef}
                placeholder="Search year, subject, or 'BECE'..."
                className="pl-10 h-11 bg-muted/30 border-primary/10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2" onClick={handleClearSearch}>
                  <X className="h-4 w-4 text-muted-foreground" />
                </Button>
              )}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 shrink-0"
              onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
              title={sortOrder === 'desc' ? "Newest first" : "Oldest first"}
            >
              {sortOrder === 'desc' ? <SortDesc className="h-5 w-5" /> : <SortAsc className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredQuestions.map((q) => {
              const paperType = getPaperTypeTag(q.title);
              const isLatest = q.year === 2024;
              return (
                <Card
                  key={q.id}
                  className={`group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 flex flex-col bg-card/50 ${isLatest ? 'border-primary/40 shadow-sm' : 'hover:border-primary/40'}`}
                  onClick={() => navigate(`/question/${q.id}`)}
                >
                  <CardHeader className="space-y-3 flex-1 pb-4">
                    <div className="flex justify-between items-start">
                      <div className={`p-2 rounded-md transition-colors ${isLatest ? 'bg-primary/10' : 'bg-slate-100 group-hover:bg-primary/10'}`}>
                        <FileText className={`h-4 w-4 ${isLatest ? 'text-primary animate-pulse' : 'text-slate-600 group-hover:text-primary'}`} />
                      </div>
                      <div className="flex gap-2">
                        {paperType && (
                          <Badge variant="outline" className="text-[10px] font-bold bg-slate-50 text-slate-700 border-slate-200">
                            {paperType}
                          </Badge>
                        )}
                        {isLatest && <Badge className="text-[9px] bg-green-600 hover:bg-green-600">NEW</Badge>}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-md font-bold leading-snug group-hover:text-primary line-clamp-2">
                        {q.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground mt-2 font-medium">
                        <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{q.subject}</span>
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{q.year}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardFooter className="pt-0 pb-4">
                    <Button variant="outline" className="w-full h-9 text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground group-active:scale-95 transition-transform">
                      Read Paper
                      <ArrowRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-1" />
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center space-y-6 border-2 border-dashed rounded-3xl bg-muted/10 border-muted-foreground/20">
            <Search className="h-12 w-12 text-muted-foreground/40 mx-auto" />
            <div className="space-y-2">
              <h2 className="text-2xl font-black">Archive Record Not Found</h2>
              <p className="text-muted-foreground max-w-sm mx-auto">
                We couldn't find any {currentLevel} papers matching your criteria. Try searching for a specific year or exploring other academic levels.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="outline" onClick={() => navigate(currentLevel === 'JHS' ? '/browse/SHS' : '/browse/JHS')}>
                Switch to {currentLevel === 'JHS' ? 'SHS' : 'JHS'}
              </Button>
              <Button variant="default" onClick={() => toast.info("Feedback sent!")}>
                <MessageSquarePlus className="mr-2 h-4 w-4" /> Request Missing Paper
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}