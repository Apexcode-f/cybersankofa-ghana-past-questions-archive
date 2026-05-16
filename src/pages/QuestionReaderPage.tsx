import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SEO } from '@/components/SEO';
import { useArchiveStore } from '@/store/use-archive-store';
import { useAuthStore } from '@/store/use-auth-store';
import { LoginDialog } from '@/components/auth/LoginDialog';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { ArrowLeft, Printer, Download, Bookmark, Maximize2, Minimize2, CheckCircle2, Lock, Key } from 'lucide-react';
export function QuestionReaderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const readerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const user = useAuthStore(s => s.user);
  const userEmail = user?.email;
  const savedQuestions = useAuthStore(s => s.savedQuestions);
  const toggleSave = useAuthStore(s => s.toggleSaveQuestion);
  const questions = useArchiveStore(s => s.questions);
  const question = useMemo(() => questions.find(q => q.id === id), [questions, id]);
  const isSaved = useMemo(() => savedQuestions.includes(id || ""), [savedQuestions, id]);
  const isAuthenticated = !!userEmail;
  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);
  const handleFullscreen = () => {
    if (!readerRef.current) return;
    if (!document.fullscreenElement) {
      readerRef.current.requestFullscreen().catch(() => toast.error("Failed"));
    } else {
      document.exitFullscreen();
    }
  };
  if (!question) {
    return (
      <AppLayout hideSidebar>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-bold">Paper Not Found</h1>
          <Button onClick={() => navigate('/')} className="mt-4">Home</Button>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout hideSidebar>
      <SEO title={question.title} />
      <div className="max-w-4xl mx-auto space-y-6 print:m-0 print:max-w-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
          <div className="flex items-center gap-2">
            <Button variant={isSaved ? "default" : "outline"} size="sm" onClick={() => {
              if (!isAuthenticated) return toast.error("Login required");
              toggleSave(question.id);
            }}>
              <Bookmark className={cn("h-4 w-4 mr-2", isSaved && "fill-current")} /> {isSaved ? 'Saved' : 'Save'}
            </Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4 mr-2" /> Print</Button>
            <Button size="sm" onClick={() => {
              if (!isAuthenticated) return toast.error("Login required");
              toast.success("Download started");
            }}>{isAuthenticated ? <Download className="h-4 w-4 mr-2" /> : <Lock className="h-4 w-4 mr-2" />} Download</Button>
          </div>
        </div>
        <div ref={readerRef} className={cn("bg-background", isFullscreen && "p-8 overflow-y-auto h-screen")}>
          <Card className={cn("border-t-4 border-t-primary print:border-none", isFullscreen && "rounded-none")}>
            <CardContent className="p-8 md:p-14 lg:p-20 space-y-12">
              <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-5xl font-extrabold uppercase">{question.subject}</h1>
                <p className="text-xl font-semibold text-muted-foreground">Year: {question.year}</p>
                <div className="flex items-center justify-center gap-2 text-green-600 text-xs font-bold">
                  <CheckCircle2 className="h-4 w-4" /> VERIFIED REPOSITORY RECORD
                </div>
              </div>
              <Separator />
              <div className="whitespace-pre-line text-lg leading-relaxed font-sans text-justify">
                {question.content}
              </div>
              {question.answers && (
                <div className="mt-12 bg-muted/30 rounded-xl p-6 border-2 border-dashed border-primary/20">
                  <Accordion type="single" collapsible>
                    <AccordionItem value="scheme" className="border-none">
                      <AccordionTrigger className="hover:no-underline font-bold text-lg text-primary">
                        <Key className="h-5 w-5 mr-2" /> View Marking Scheme
                      </AccordionTrigger>
                      <AccordionContent className="pt-4">
                        <div className="bg-background p-4 rounded border whitespace-pre-line font-mono text-sm">
                          {question.answers}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-center gap-4 text-xs text-muted-foreground print:hidden">
          <button onClick={handleFullscreen} className="flex items-center gap-1">
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />} Fullscreen
          </button>
        </div>
      </div>
    </AppLayout>
  );
}