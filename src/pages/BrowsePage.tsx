import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SEO } from '@/components/SEO';
import { useArchiveStore } from '@/store/use-archive-store';
import {
  Search, FileText, Calendar, ArrowRight, BookOpen, X,
  Users, GraduationCap, Library, MessageSquarePlus, SortDesc, SortAsc,
  FilterX
} from 'lucide-react';
import { toast } from 'sonner';
export function BrowsePage() {
  const { level } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const questions = useArchiveStore(useShallow(s => s.questions));
  const currentLevel = useMemo(() => {
    if (level === 'SHS') return 'SHS';
    if (level === 'NOVDEC') return 'NOVDEC';
    return 'JHS';
  }, [level]);
  const activeSubject = searchParams.get('subject');
  useEffect(() => {
    // Auto-focus search on load
    searchInputRef.current?.focus();
  }, [level]);
  const filteredQuestions = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    const results = questions.filter(q => {
      const matchLevel = q.level === currentLevel;
      const matchSubject = !activeSubject || q.subject === activeSubject;
      if (!trimmedQuery) return matchLevel && matchSubject;
      const qTitle = q.title.toLowerCase();
      const qSubject = q.subject.toLowerCase();
      const qYear = q.year.toString();
      return matchLevel && matchSubject && (
        qTitle.includes(trimmedQuery) ||
        qSubject.includes(trimmedQuery) ||
        qYear.includes(trimmedQuery)
      );
    });
    return [...results].sort((a, b) =>
      sortOrder === 'desc' ? b.year - a.year : a.year - b.year
    );
  }, [currentLevel, activeSubject, searchQuery, sortOrder, questions]);
  const getPaperTypeTag = (title: string) => {
    if (title.includes('P1')) return { label: 'P1', color: 'bg-blue-100 text-blue-700' };
    if (title.includes('P2')) return { label: 'P2', color: 'bg-green-100 text-green-700' };
    if (title.includes('P3')) return { label: 'P3', color: 'bg-indigo-100 text-indigo-700' };
    return null;
  };
  const handleClearFilters = () => {
    setSearchQuery('');
    setSearchParams({});
  };
  const levelFullName = currentLevel === 'NOVDEC' ? 'Private Candidate' : currentLevel === 'SHS' ? 'Senior High School' : 'Junior High School';
  return (
    <AppLayout>
      <SEO
        title={activeSubject ? `${activeSubject} ${currentLevel} Archives` : `All ${currentLevel} Records`}
        description={`Explore the full 2015-2024 academic archive for ${currentLevel}.`}
      />
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-sm px-1.5 uppercase font-bold text-[10px] tracking-widest bg-primary/5 flex items-center gap-1.5 py-0.5">
                {currentLevel === 'SHS' ? <Library className="h-4 w-4" /> : currentLevel === 'NOVDEC' ? <Users className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
                {currentLevel === 'JHS' ? 'BECE' : currentLevel === 'SHS' ? 'WASSCE' : 'Private'} Portal
              </Badge>
              <Badge variant="secondary" className="rounded-sm px-1.5 text-[10px] font-medium">
                {filteredQuestions.length} Records
              </Badge>
            </div>
            <h1 className="text-3xl font-black tracking-tight truncate max-w-2xl">
              {activeSubject || `All ${levelFullName} Records`}
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {(searchQuery || activeSubject) && (
              <Button variant="ghost" size="sm" onClick={handleClearFilters} className="text-muted-foreground hover:text-primary whitespace-nowrap">
                <FilterX className="mr-2 h-4 w-4" /> Clear All
              </Button>
            )}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                ref={searchInputRef}
                placeholder="Search subjects or years..."
                className="pl-10 h-11 bg-muted/30"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setSearchQuery('')}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 shrink-0"
              onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            >
              {sortOrder === 'desc' ? <SortDesc className="h-5 w-5" /> : <SortAsc className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredQuestions.map((q) => {
              const pType = getPaperTypeTag(q.title);
              const isLatest = q.year >= 2023;
              return (
                <Card
                  key={q.id}
                  className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 bg-card/50 flex flex-col"
                  onClick={() => navigate(`/question/${q.id}`)}
                >
                  <CardHeader className="space-y-3 flex-1 pb-4">
                    <div className="flex justify-between items-start">
                      <div className={`p-2 rounded-md ${isLatest ? 'bg-primary/10' : 'bg-muted'}`}>
                        <FileText className={`h-4 w-4 ${isLatest ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div className="flex gap-2">
                        {pType && <Badge variant="secondary" className={`${pType.color} border-none text-[10px]`}>{pType.label}</Badge>}
                        {isLatest && <Badge className="text-[9px] bg-amber-600">LATEST</Badge>}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-md font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">{q.title}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground mt-2">
                        <Badge variant="outline" className="font-normal border-muted-foreground/20">{q.subject}</Badge>
                        <span className="flex items-center gap-1 font-bold"><Calendar className="h-3 w-3" />{q.year}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardFooter className="pt-0 pb-4">
                    <Button variant="outline" className="w-full h-9 text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground">
                      Access Paper <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4 border-2 border-dashed rounded-3xl bg-muted/10">
            <Search className="h-12 w-12 text-muted-foreground/30 mx-auto" />
            <div className="space-y-2">
              <h2 className="text-xl font-bold">No Records Found</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                {searchQuery ? `We couldn't find any results for "${searchQuery}".` : "No records match the current filters."}
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-4">
              <Button variant="outline" onClick={handleClearFilters}>
                Clear All Filters
              </Button>
              <Button variant="default" onClick={() => toast.info("Request noted!")}>
                <MessageSquarePlus className="mr-2 h-4 w-4" /> Request Subject
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}