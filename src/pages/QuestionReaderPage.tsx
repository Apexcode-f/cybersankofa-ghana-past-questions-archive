import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PAST_QUESTIONS } from '@/data/mockArchive';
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
  Unlock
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
  const userEmail = useAuthStore((s) => s.user?.email);
  const isAuthenticated = !!userEmail;
  const isSaved = useAuthStore((s) => s.savedQuestions.includes(id || ""));
  const toggleSave = useAuthStore((s) => s.toggleSaveQuestion);
  const question = PAST_QUESTIONS.find(q => q.id === id);
  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = !!document.fullscreenElement;
      setIsFullscreen(active);
      if (!active) {
        document.body.style.overflow = 'auto';
      } else {
        document.body.style.overflow = 'hidden';
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.body.style.overflow = 'auto';
    };
  }, []);
  const handlePrint = () => {
    window.print();
  };
  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success('Link Copied', {
      description: 'Archive record link copied to clipboard.',
    });
  };
  const handleFullscreen = () => {
    if (!readerRef.current) return;
    if (!document.fullscreenElement) {
      readerRef.current.requestFullscreen().catch((err) => {
        toast.error("Fullscreen failed", { description: err.message });
      });
    } else {
      document.exitFullscreen();
    }
  };
  const handleDownload = () => {
    if (!isAuthenticated) {
      toast.error('Authentication Required', {
        description: 'Please log in to download official PDF archives.',
      });
      return;
    }
    toast.promise(new Promise(resolve => setTimeout(resolve, 2000)), {
      loading: 'Generating encrypted PDF...',
      success: 'Paper downloaded successfully!',
      error: 'Download failed. Please try again.',
    });
  };
  const handleSaveToggle = () => {
    if (!isAuthenticated) {
      toast.error('Session Required', {
        description: 'Sign in to bookmark this paper in your dashboard.',
      });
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
      <div className="max-w-4xl mx-auto space-y-6 print:m-0 print:max-w-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="w-fit hover:bg-muted">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Archive
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant={isSaved ? "default" : "outline"}
              size="sm"
              className="flex items-center"
              onClick={handleSaveToggle}
            >
              <Bookmark className={cn("mr-2 h-4 w-4", isSaved && "fill-current")} />
              {isSaved ? 'Saved' : 'Save Record'}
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
          <Card className={cn(
            "shadow-2xl border-t-4 border-t-primary overflow-hidden print:shadow-none print:border-none print:bg-white relative",
            isFullscreen && "rounded-none shadow-none border-t-0 max-w-5xl mx-auto"
          )}>
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none hidden print:block flex items-center justify-center rotate-45 select-none">
              <span className="text-8xl font-black">CyberSankofa Archive</span>
            </div>
            <CardContent className="p-6 md:p-14 lg:p-20 space-y-12 print:p-8">
              <div className="text-center space-y-4">
                <div className="flex justify-center flex-wrap gap-2 mb-2 print:hidden">
                  <Badge variant="outline" className="px-4 py-1 border-primary/20 bg-primary/5">
                    {levelLabelMap[question.level] || question.level} Portal
                  </Badge>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-foreground print:text-black print:text-3xl">
                  {question.subject}
                </h1>
                <p className="text-xl font-semibold text-muted-foreground print:text-gray-600 print:text-base">Official Examination Year: {question.year}</p>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground pt-2">
                  <span className="font-mono uppercase">REF: {question.id}</span>
                  <Separator orientation="vertical" className="hidden sm:block h-4" />
                  <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-medium print:text-green-700">
                    <CheckCircle2 className="h-3 w-3" /> Verified Official Source
                  </span>
                </div>
              </div>
              <Separator className="bg-foreground/10 print:bg-black/20" />
              <div className="max-w-none text-foreground/90 bg-slate-50/40 dark:bg-slate-900/10 p-6 md:p-12 rounded-xl border border-dashed relative overflow-hidden print:bg-transparent print:border-none print:p-0">
                {!isAuthenticated && (
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none print:hidden" />
                )}
                <div className="whitespace-pre-line text-base md:text-lg leading-relaxed font-sans space-y-8 text-justify print:text-black print:text-sm print:space-y-4">
                  {question.content.split('\n\n').map((paragraph, idx) => (
                    <div key={idx} className={cn(
                      paragraph.includes('SECTION') ? "font-bold text-xl md:text-2xl mt-8 mb-4 border-b pb-2 text-primary print:text-black print:text-lg print:mt-6 print:page-break-after-avoid" : "mb-6 last:mb-0 print:mb-4"
                    )}>
                      {paragraph.includes('SECTION') ? paragraph.toUpperCase() : paragraph}
                    </div>
                  ))}
                </div>
              </div>
              <Separator className="bg-foreground/5 mt-16 print:bg-black/10 print:mt-10" />
              <div className="flex flex-col items-center gap-4 pt-4 text-sm text-muted-foreground print:text-black print:text-[10px] print:pt-4">
                <p className="italic text-center">© CyberSankofa Digital Archive Systems - Secure Educational Repository</p>
                <div className="flex items-center gap-8 print:hidden">
                  <button onClick={handleShare} className="hover:text-primary flex items-center gap-1.5 transition-colors font-medium">
                    <Share2 className="h-4 w-4" /> Share Record
                  </button>
                  <button onClick={handleFullscreen} className="hover:text-primary flex items-center gap-1.5 transition-colors font-medium">
                    {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    {isFullscreen ? 'Exit Fullscreen' : 'Toggle Fullscreen'}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        {!isAuthenticated ? (
          <Card className="bg-primary/5 border-primary/20 overflow-hidden print:hidden">
            <div className="flex flex-col md:flex-row items-center gap-6 p-6">
              <div className="p-4 bg-primary/10 rounded-full shrink-0">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl font-bold">Unlock Full Archive Access</h3>
                <p className="text-muted-foreground text-sm">Student accounts receive unlimited downloads, marking schemes, and cloud-synced study lists.</p>
              </div>
              <LoginDialog>
                <Button size="lg" className="font-bold px-8 w-full md:w-auto">Sign Up Free</Button>
              </LoginDialog>
            </div>
          </Card>
        ) : (
          <div className="bg-green-500/5 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-green-500/10 print:hidden">
            <div className="text-center md:text-left flex items-center gap-4">
              <div className="h-10 w-10 bg-green-500/10 rounded-full flex items-center justify-center shrink-0">
                <Unlock className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Premium Features Enabled</h4>
                <p className="text-sm text-muted-foreground">You have unrestricted access to this document and its associated marking schemes.</p>
              </div>
            </div>
            <Button variant="secondary" size="lg" className="whitespace-nowrap font-bold w-full md:w-auto" onClick={() => toast.success('Marking scheme requested!')}>
              View Marking Scheme
            </Button>
          </div>
        )}
      </div>
      <style>{`
        @media print {
          body { background: white !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; }
          header, footer, .sidebar-inset, nav, .print\\:hidden, button, [role="button"] { display: none !important; }
          .max-w-7xl, .max-w-4xl { max-width: none !important; margin: 0 !important; }
          .print\\:m-0 { margin: 0 !important; max-width: 100% !important; display: block !important; }
          .print\\:p-0 { padding: 0 !important; }
          .print\\:page-break-after-avoid { page-break-after: avoid; }
          .print\\:block { display: block !important; }
          @page { margin: 2cm; size: auto; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
      `}</style>
    </AppLayout>
  );
}