import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import {
  ArrowLeft,
  Printer,
  Download,
  Bookmark,
  Share2,
  Maximize2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
const levelLabelMap: Record<string, string> = {
  'JHS': 'Junior High',
  'SHS': 'Senior High',
  'NOVDEC': 'Private Candidate'
};
export function QuestionReaderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const question = PAST_QUESTIONS.find(q => q.id === id);
  if (!question) {
    return (
      <AppLayout hideSidebar>
        <div className="max-w-md mx-auto py-24 text-center space-y-6">
          <div className="flex justify-center">
            <AlertCircle className="h-16 w-16 text-destructive" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Document Not Found</h1>
            <p className="text-muted-foreground">The question paper you're looking for doesn't exist or has been moved.</p>
          </div>
          <Button onClick={() => navigate('/')} className="w-full">Return Home</Button>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout hideSidebar>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation / Toolbar Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="w-fit">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Archive
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex"><Bookmark className="mr-2 h-4 w-4" /> Save</Button>
            <Button variant="outline" size="sm"><Printer className="mr-2 h-4 w-4" /> Print</Button>
            <Button variant="default" size="sm"><Download className="mr-2 h-4 w-4" /> Download PDF</Button>
          </div>
        </div>
        {/* Main Document Viewer */}
        <Card className="shadow-xl border-t-4 border-t-primary overflow-hidden">
          <CardContent className="p-8 md:p-16 space-y-12">
            {/* Document Header */}
            <div className="text-center space-y-4">
              <div className="flex justify-center flex-wrap gap-2 mb-2">
                <Badge variant="outline" className="px-4 py-1 border-primary/20 bg-primary/5">
                  {levelLabelMap[question.level] || question.level} Portal
                </Badge>
                <Badge 
                  variant={question.difficulty === 'Hard' ? 'destructive' : question.difficulty === 'Medium' ? 'default' : 'secondary'} 
                  className="px-4 py-1"
                >
                  {question.difficulty} Difficulty
                </Badge>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-foreground">
                {question.subject}
              </h1>
              <p className="text-xl font-semibold text-muted-foreground">Official Examination Year: {question.year}</p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground pt-2">
                <span className="font-mono">ARCHIVE-REF: {question.id}</span>
                <Separator orientation="vertical" className="hidden sm:block h-4" />
                <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-medium">
                  <CheckCircle2 className="h-3 w-3" /> Verified Official Source
                </span>
              </div>
            </div>
            <Separator className="bg-foreground/10" />
            {/* Content Area */}
            <div className="prose prose-blue max-w-none prose-lg md:prose-xl leading-relaxed font-sans text-foreground/90 bg-slate-50/50 dark:bg-slate-900/20 p-6 md:p-10 rounded-xl border border-dashed">
              <div className="whitespace-pre-line">
                {question.content}
              </div>
            </div>
            <Separator className="bg-foreground/5 mt-16" />
            {/* Document Footer */}
            <div className="flex flex-col items-center gap-4 pt-4 text-sm text-muted-foreground">
              <p className="italic text-center">© CyberSankofa Digital Archive Systems - Secure Educational Repository</p>
              <div className="flex items-center gap-8">
                <button className="hover:text-primary flex items-center gap-1.5 transition-colors font-medium">
                  <Share2 className="h-4 w-4" /> Share Record
                </button>
                <button className="hover:text-primary flex items-center gap-1.5 transition-colors font-medium">
                  <Maximize2 className="h-4 w-4" /> Toggle Fullscreen
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Bottom Call to Action */}
        <div className="bg-primary/5 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-primary/10">
          <div className="text-center md:text-left">
            <h4 className="font-bold text-lg">Examination Support Available</h4>
            <p className="text-sm text-muted-foreground max-w-md">
              Access verified marking schemes, student model answers, and tutor commentary for this specific paper.
            </p>
          </div>
          <Button variant="secondary" size="lg" className="whitespace-nowrap font-bold">
            Request Answer Key
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}