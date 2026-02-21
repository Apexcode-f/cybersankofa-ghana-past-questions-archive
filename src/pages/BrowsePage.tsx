import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import { Search, FileText, Calendar, Filter, ArrowRight, BookOpen } from 'lucide-react';
export function BrowsePage() {
  const { level } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const currentLevel = level === 'SHS' ? 'SHS' : 'JHS';
  const activeSubject = searchParams.get('subject');
  const filteredQuestions = useMemo(() => {
    return PAST_QUESTIONS.filter(q =>
      q.level === currentLevel &&
      (!activeSubject || q.subject === activeSubject) &&
      (q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
       q.subject.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [currentLevel, activeSubject, searchQuery]);
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              {currentLevel} Archive {activeSubject ? ` - ${activeSubject}` : ''}
            </h1>
            <p className="text-muted-foreground">
              Showing {filteredQuestions.length} exam papers for {currentLevel} students.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by title or topic..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        {/* Results Grid */}
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuestions.map((q) => (
              <Card key={q.id} className="group hover:border-primary transition-all hover:shadow-md flex flex-col">
                <CardHeader className="space-y-2 flex-1">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant={q.difficulty === 'Hard' ? 'destructive' : q.difficulty === 'Medium' ? 'default' : 'secondary'}>
                      {q.difficulty}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">
                    {q.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {q.subject}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {q.year}</span>
                  </div>
                </CardHeader>
                <CardFooter className="pt-0">
                  <Button className="w-full mt-2" onClick={() => navigate(`/question/${q.id}`)}>
                    View Question Paper
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4 border-2 border-dashed rounded-xl bg-muted/30">
            <div className="flex justify-center">
              <div className="p-4 bg-muted rounded-full">
                <Search className="h-12 w-12 text-muted-foreground/50" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">No questions found</h2>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Try adjusting your search query or subject filters to find what you're looking for.
              </p>
            </div>
            <Button variant="outline" onClick={() => { setSearchQuery(''); navigate(`/browse/${currentLevel}`); }}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}