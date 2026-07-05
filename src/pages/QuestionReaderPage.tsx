import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SEO } from '@/components/SEO';
import { useArchiveStore } from '@/store/use-archive-store';
import { useAuthStore } from '@/store/use-auth-store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { ArrowLeft, Printer, Download, Bookmark, Maximize2, Minimize2, CheckCircle2, Lock, Key, ShieldCheck } from 'lucide-react';
export function QuestionReaderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const readerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const userEmail = useAuthStore(s => s.user?.email);
  const savedQuestions = useAuthStore(useShallow(s => s.savedQuestions));
  const toggleSave = useAuthStore(s => s.toggleSaveQuestion);
  const questions = useArchiveStore(useShallow(s => s.questions));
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
      readerRef.current.requestFullscreen().catch(() => toast.error("Browser denied fullscreen request"));
    } else {
      document.exitFullscreen();
    }
  };
  if (!question) {
    return (
      <AppLayout hideSidebar>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-bold">Academic Record Not Found</h1>
          <p className="text-muted-foreground mt-2">The requested paper may have been archived or removed from the registry.</p>
          <Button onClick={() => navigate('/')} className="mt-6 font-bold" variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Return to Library
          </Button>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout hideSidebar>
      <SEO title={question.title} />
      <div className="max-w-4xl mx-auto space-y-6 print:m-0 print:max-w-none pb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="font-bold">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Browse
          </Button>
          <div className="flex items-center gap-2">
            <Button variant={isSaved ? "default" : "outline"} size="sm" className="font-bold" onClick={() => {
              if (!isAuthenticated) return toast.error("Please sign in to save records");
              toggleSave(question.id);
            }}>
              <Bookmark className={cn("h-4 w-4 mr-2", isSaved && "fill-current")} /> {isSaved ? 'Saved to Library' : 'Save Record'}
            </Button>
            <Button variant="outline" size="sm" className="font-bold" onClick={() => window.print()}>
              <Printer className="h-4 w-4 mr-2" /> Print
            </Button>
            <Button size="sm" className="font-bold shadow-sm" onClick={() => {
              if (!isAuthenticated) return toast.error("Verification required for document downloads");
              toast.success("Preparing PDF document...");
            }}>
              {isAuthenticated ? <Download className="h-4 w-4 mr-2" /> : <Lock className="h-4 w-4 mr-2" />} Download PDF
            </Button>
          </div>
        </div>
        <div ref={readerRef} className={cn("bg-background transition-all", isFullscreen && "p-4 sm:p-8 lg:p-12 overflow-y-auto h-screen w-full")}>
          <Card className={cn("border-t-4 border-t-primary shadow-xl print:shadow-none print:border-none relative overflow-hidden", isFullscreen && "rounded-none max-w-5xl mx-auto")}>
            {/* Watermark for Print & Digital Realism */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] flex items-center justify-center rotate-[-35deg] select-none z-0">
              <span className="text-8xl font-black whitespace-nowrap">FRANKO PASSCO OFFICIAL</span>
            </div>
            <CardContent className="p-8 md:p-14 lg:p-20 space-y-12 relative z-10">
              <div className="text-center space-y-6">
                <div className="flex items-center justify-center gap-2 text-primary/60 text-[10px] font-black tracking-widest uppercase mb-2">
                  <ShieldCheck className="h-3.5 w-3.5" /> Ghana National Academic Archive System
                </div>
                <h1 className="text-3xl md:text-6xl font-black uppercase tracking-tight leading-none">{question.subject}</h1>
                <div className="flex items-center justify-center gap-4 text-xl font-bold text-muted-foreground italic">
                  <span>Year: {question.year}</span>
                  <span className="h-1 w-1 bg-muted-foreground rounded-full" />
                  <span>Level: {question.level}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-green-600 bg-green-500/5 py-2 px-4 rounded-full w-fit mx-auto text-xs font-black border border-green-500/20">
                  <CheckCircle2 className="h-4 w-4" /> VERIFIED REPOSITORY RECORD
                </div>
              </div>
              <Separator className="opacity-50" />
              <div className="whitespace-pre-line text-lg md:text-xl leading-[1.8] font-sans text-foreground/90 selection:bg-primary/20">
                {question.content}
              </div>
              {question.answers && (
                <div className="mt-16 bg-primary/[0.03] rounded-2xl p-6 sm:p-10 border-2 border-dashed border-primary/20 print:border-solid print:bg-white print:p-0">
                  <Accordion type="single" collapsible defaultValue="scheme" className="w-full">
                    <AccordionItem value="scheme" className="border-none">
                      <AccordionTrigger className="hover:no-underline font-black text-xl text-primary flex items-center gap-3 print:hidden">
                        <Key className="h-6 w-6" /> View Official Marking Scheme
                      </AccordionTrigger>
                      {/* For print, we want the title but the accordion trigger might not look good */}
                      <div className="hidden print:block font-black text-xl text-black mb-6">
                        OFFICIAL MARKING SCHEME & GUIDELINES
                      </div>
                      <AccordionContent className="pt-8">
                        <div className="bg-background p-6 md:p-8 rounded-xl border-2 border-primary/10 whitespace-pre-line font-mono text-sm md:text-base leading-relaxed text-foreground shadow-sm">
                          {question.answers}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              )}
              <div className="mt-12 text-center text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest print:hidden">
                End of Academic Record • Franko Passco Archive v1.0
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-center gap-6 text-xs font-bold text-muted-foreground/60 print:hidden py-4">
          <button 
            onClick={handleFullscreen} 
            className="flex items-center gap-2 hover:text-primary transition-colors px-3 py-1.5 bg-secondary/50 rounded-lg"
          >
            {isFullscreen ? (
              <><Minimize2 className="h-4 w-4" /> Exit Fullscreen</>
            ) : (
              <><Maximize2 className="h-4 w-4" /> Reading Mode</>
            )}
          </button>
          <div className="flex items-center gap-1.5 opacity-50">
            <Printer className="h-3.5 w-3.5" /> Optimized for A4 Print
          </div>
        </div>
      </div>
    </AppLayout>
  );
}