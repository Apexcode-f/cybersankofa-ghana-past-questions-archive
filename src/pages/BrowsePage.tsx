import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { useArchiveStore } from '@/store/use-archive-store';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SEO } from '@/components/SEO';
import {
  Search, FileText, ArrowRight, X,
  GraduationCap, Library, Users, SortDesc, SortAsc, FilterX, ArchiveX
} from 'lucide-react';
export function BrowsePage() {
  const { level } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const questions = useArchiveStore(useShallow(s => s.questions));
  const currentLevel = useMemo(() => {
    if (level === 'SHS' || level === 'NOVDEC' || level === 'JHS') return level;
    return 'JHS';
  }, [level]);
  const activeSubject = searchParams.get('subject');
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);
  const filteredQuestions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return questions
      .filter(q => {
        const matchLevel = q.level === currentLevel;
        const matchSubject = !activeSubject || q.subject === activeSubject;
        if (!query) return matchLevel && matchSubject;
        return matchLevel && matchSubject && (
          q.title.toLowerCase().includes(query) ||
          q.subject.toLowerCase().includes(query) ||
          q.year.toString().includes(query)
        );
      })
      .sort((a, b) => sortOrder === 'desc' ? b.year - a.year : a.year - b.year);
  }, [questions, currentLevel, activeSubject, searchQuery, sortOrder]);
  const handleClear = () => {
    setSearchQuery('');
    setSearchParams({});
  };
  return (
    <AppLayout>
      <SEO title={`${currentLevel} Archives`} />
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="uppercase font-bold text-[10px] bg-primary/5">
                {currentLevel === 'SHS' ? <Library className="h-3 w-3 mr-1" /> : currentLevel === 'NOVDEC' ? <Users className="h-3 w-3 mr-1" /> : <GraduationCap className="h-3 w-3 mr-1" />}
                {currentLevel} Portal
              </Badge>
              <Badge variant="secondary" className="text-[10px]">{filteredQuestions.length} Records Found</Badge>
            </div>
            <h1 className="text-3xl font-black">{activeSubject || `All ${currentLevel} Records`}</h1>
          </div>
          <div className="flex items-center gap-3">
            {(searchQuery || activeSubject) && <Button variant="ghost" size="sm" onClick={handleClear} className="h-10"><FilterX className="mr-2 h-4 w-4" /> Clear</Button>}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input ref={searchInputRef} placeholder="Search archives..." className="pl-10 h-10 bg-secondary/50" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && <X className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground" onClick={() => setSearchQuery('')} />}
            </div>
            <Button variant="outline" size="icon" className="h-10 w-10 shrink-0" onClick={() => setSortOrder(s => s === 'desc' ? 'asc' : 'desc')}>
              {sortOrder === 'desc' ? <SortDesc className="h-4 w-4" /> : <SortAsc className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredQuestions.map((q) => (
              <Card key={q.id} className="group cursor-pointer hover:shadow-xl transition-all border-2 hover:border-primary/50" onClick={() => navigate(`/question/${q.id}`)}>
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-primary/10 rounded-md"><FileText className="h-4 w-4 text-primary" /></div>
                    <Badge variant="outline" className="text-[10px] font-bold">{q.year}</Badge>
                  </div>
                  <h3 className="font-bold leading-tight group-hover:text-primary transition-colors text-lg">{q.title}</h3>
                  <p className="text-xs text-muted-foreground mt-2 font-medium">{q.subject}</p>
                </CardHeader>
                <CardFooter className="pt-0"><Button variant="secondary" className="w-full h-9 text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors">Access Record <ArrowRight className="ml-2 h-3 w-3" /></Button></CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 bg-muted/20 rounded-3xl border-2 border-dashed">
            <div className="p-4 bg-background rounded-full shadow-sm">
              <ArchiveX className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold">No Records Found</h3>
              <p className="text-muted-foreground max-w-xs mx-auto text-sm">We couldn't find any past questions matching "{searchQuery || activeSubject}". Try adjusting your filters or search terms.</p>
            </div>
            <Button onClick={handleClear} variant="outline" size="sm">Reset All Filters</Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}