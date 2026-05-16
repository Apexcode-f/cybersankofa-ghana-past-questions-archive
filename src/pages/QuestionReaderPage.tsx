import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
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
import {
  ArrowLeft,
  Printer,
  Download,
  Bookmark,
  Share2,
  Maximize2,
  Minimize2,
  AlertCircle,
  CheckCircle2,
  Lock,
  Key,
  Quote,
  ShieldCheck
} from 'lucide-react';
const levelLabelMap: Record<string, string> = {
  'JHS': 'Junior High',
  'SHS': 'Senior High',
  'NOVDEC': 'Private Candidate'
};
export function QuestionReaderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const readerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [markingSchemeOpen, setMarkingSchemeOpen] = useState("");
  const user = useAuthStore(useShallow(s => s.user));
  const savedQuestions = useAuthStore(useShallow(s => s.savedQuestions));
  const toggleSave = useAuthStore(s => s.toggleSaveQuestion);
  const questions = useArchiveStore(useShallow(s => s.questions));
  const isAuthenticated = !!user?.email;
  const question = useMemo(() => questions.find(q => q.id === id), [questions, id]);
  const isSaved = useMemo(() => savedQuestions.includes(id || ""), [savedQuestions, id]);
  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
  const handlePrint = () => window.print();
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link Copied');
  };
  const handleCopyCitation = () => {
    if (!question) return;
    const currentYear = new Date().getFullYear();
    const citation = `CyberSankofa Archive (${question.year || currentYear}). ${question.title}. Ghana Digital Examination Resource Repository. Verified Academic Reference ID: ${question.id}`;
    navigator.clipboard.writeText(citation);
    toast.success('Citation Copied', { description: 'Academic reference added to clipboard.' });
  };
  const handleFullscreen = () => {
    if (!readerRef.current) return;
    if (!document.fullscreenElement) {
      setMarkingSchemeOpen(""); // Collapse schemes to maximize view space
      readerRef.current.requestFullscreen().catch(() => toast.error("Fullscreen failed"));
    } else {
      document.exitFullscreen();
    }
  };
  const handleDownload = () => {
    if (!isAuthenticated) {
      toast.error('Authentication Required');
      return;
    }
    toast.promise(new Promise(resolve => setTimeout(resolve, 2000)), {
      loading: 'Generating PDF Archive...',
      success: 'Official Paper downloaded successfully!',
      error: 'Download failed.',
    });
  };
  const handleSaveToggle = () => {
    if (!isAuthenticated) {
      toast.error('Session Required');
      return;
    }
    if (question) {
      toggleSave(question.id);
      toast.success(isSaved ? 'Removed from Dashboard' : 'Saved to Dashboard');
    }
  };
  if (!question) {
    return (
      <AppLayout hideSidebar>
        <div className="max-w-md mx-auto py-24 text-center space-y-6">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto" />
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Document Not Found</h1>
            <p className="text-muted-foreground">This paper may have been archived or moved by an administrator.</p>
          </div>
          <Button onClick={() => navigate('/')} className="w-full">Return Home</Button>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout hideSidebar>
      <SEO
        title={`${question.year} ${question.subject} ${question.title}`}
        description={`Read and solve the official ${question.year} ${question.level} ${question.subject} examination questions.`}
        ogType="article"
      />
      <div className="max-w-4xl mx-auto space-y-6 print:m-0 print:max-w-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="w-fit">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Archive
          </Button>
          <div className="flex items-center gap-2">
            <Button variant={isSaved ? "default" : "outline"} size="sm" onClick={handleSaveToggle}>
              <Bookmark className={cn("mr-2 h-4 w-4", isSaved && "fill-current")} />
              {isSaved ? 'Saved' : 'Save Record'}
            </Button>
            <Button variant="outline" size="sm" onClick={handleCopyCitation} title="Copy academic citation">
              <Quote className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
            <Button variant="default" size="sm" onClick={handleDownload}>
              {isAuthenticated ? <Download className="mr-2 h-4 w-4" /> : <Lock className="mr-2 h-4 w-4" />}
              Download PDF
            </Button>
          </div>
        </div>
        <div ref={readerRef} className={cn("bg-background", isFullscreen && "p-4 md:p-8 overflow-y-auto h-screen")}>
          <Card className={cn("border-t-4 border-t-primary overflow-hidden print:border-none print:shadow-none", isFullscreen && "rounded-none max-w-5xl mx-auto")}>
            <CardContent className="p-6 md:p-14 lg:p-20 space-y-12 print:p-0">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="px-4 py-1 print:hidden">{levelLabelMap[question.level] || question.level} Portal</Badge>
                <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight print:text-black">{question.subject}</h1>
                <p className="text-xl font-semibold text-muted-foreground print:text-black">Examination Year: {question.year}</p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <span className="font-mono">REF: {question.id}</span>
                  <Separator orientation="vertical" className="h-4" />
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <CheckCircle2 className="h-3 w-3" /> Verified Source
                  </span>
                </div>
              </div>
              <Separator className="print:bg-black" />
              <div className="whitespace-pre-line text-base md:text-lg leading-relaxed font-sans space-y-10 text-justify print:text-black print:leading-normal">
                {question.content.split('\n\n').map((paragraph, idx) => (
                  <div key={idx} className={cn(
                    paragraph.includes('SECTION')
                      ? "font-bold text-xl md:text-2xl mt-12 mb-6 border-b pb-2 text-primary print:text-black print:border-black"
                      : "mb-8 leading-loose"
                  )}>
                    {paragraph.includes('SECTION') ? paragraph.toUpperCase() : paragraph}
                  </div>
                ))}
              </div>
              {question.answers && (
                <div className="mt-16 bg-muted/30 rounded-xl p-4 md:p-8 border-2 border-dashed border-primary/20 print:bg-white print:border-solid print:border-black print:p-8 print:mt-24">
                  <div className="hidden print:flex items-center gap-2 font-bold text-2xl mb-6 text-black uppercase border-b-2 border-black pb-2">
                    <ShieldCheck className="h-6 w-6" /> Official Marking Scheme
                  </div>
                  <Accordion
                    type="single"
                    collapsible
                    className="w-full"
                    value={markingSchemeOpen}
                    onValueChange={setMarkingSchemeOpen}
                  >
                    <AccordionItem value="marking-scheme" className="border-none">
                      <AccordionTrigger className="hover:no-underline py-2 print:hidden">
                        <div className="flex items-center gap-3 text-primary font-bold text-lg">
                          <Key className="h-5 w-5" />
                          <span>View Official Marking Scheme</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-6 print:block">
                        <div className="bg-background rounded-lg p-6 border shadow-sm whitespace-pre-line font-mono text-sm md:text-base leading-loose print:border-none print:shadow-none print:p-0 print:text-black">
                          {question.answers}
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground italic print:hidden">
                          <AlertCircle className="h-3 w-3" />
                          Disclaimer: Schemes are for educational reference only.
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              )}
              <Separator className="print:hidden" />
              {/* Printed Branding */}
              <div className="hidden print:flex flex-col items-center gap-2 pt-8 border-t border-black text-xs">
                <p className="font-bold">VERIFIED REPOSITORY RECORD - CYBERSANKOFA DIGITAL ARCHIVE SYSTEMS</p>
                <p>Digital Stamp: {question.id.toUpperCase()}-{new Date().getTime()}</p>
                <p>© {new Date().getFullYear()} Educational Resource Repository of Ghana</p>
              </div>
              <div className="flex flex-col items-center gap-4 pt-4 text-sm text-muted-foreground print:hidden">
                <p className="italic">© CyberSankofa Digital Archive Systems</p>
                <div className="flex items-center gap-8">
                  <button onClick={handleShare} className="hover:text-primary flex items-center gap-1.5 transition-colors">
                    <Share2 className="h-4 w-4" /> Share
                  </button>
                  <button onClick={handleFullscreen} className="hover:text-primary flex items-center gap-1.5 transition-colors">
                    {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />} Fullscreen
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        {!isAuthenticated && (
          <Card className="bg-primary/5 border-primary/20 print:hidden">
            <div className="flex flex-col md:flex-row items-center gap-6 p-6">
              <div className="p-4 bg-primary/10 rounded-full shrink-0"><Lock className="h-8 w-8 text-primary" /></div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl font-bold">Unlock Full Archive Access</h3>
                <p className="text-muted-foreground text-sm">Sign in to download official PDF archives and view marking schemes.</p>
              </div>
              <LoginDialog><Button size="lg" className="px-8 w-full md:w-auto">Sign Up Free</Button></LoginDialog>
            </div>
          </Card>
        )}
      </div>
      <style>{`
        @media print {
          body { 
            background: white !important; 
            padding: 0 !important; 
            margin: 0 !important;
            color: black !important;
            -webkit-print-color-adjust: exact;
          }
          header, footer, nav, .print\\:hidden, button, [role="separator"] { 
            display: none !important; 
          }
          .max-w-4xl { 
            max-width: none !important; 
            width: 100% !important;
            margin: 0 !important; 
            padding: 0 !important;
          }
          .Card { 
            border: none !important; 
            box-shadow: none !important; 
          }
          @page { 
            margin: 2cm; 
            size: A4;
          }
          * {
            color: black !important;
            text-shadow: none !important;
            background: transparent !important;
            box-shadow: none !important;
          }
          h1, p, div {
            color: black !important;
          }
        }
      `}</style>
    </AppLayout>
  );
}