import React from 'react';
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
import {
  ArrowLeft,
  Printer,
  Download,
  Bookmark,
  Share2,
  Maximize2,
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
  const user = useAuthStore((s) => s.user);
  const savedQuestions = useAuthStore((s) => s.savedQuestions);
  const toggleSave = useAuthStore((s) => s.toggleSaveQuestion);
  const question = PAST_QUESTIONS.find(q => q.id === id);
  const isSaved = question ? savedQuestions.includes(question.id) : false;
  const handleDownload = () => {
    if (!user) {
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
    if (!user) {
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
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation / Toolbar Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="w-fit">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Archive
          </Button>
          <div className="flex items-center gap-2">
            <Button 
              variant={isSaved ? "default" : "outline"} 
              size="sm" 
              className="flex items-center"
              onClick={handleSaveToggle}
            >
              <Bookmark className={isSaved ? "mr-2 h-4 w-4 fill-current" : "mr-2 h-4 w-4"} /> 
              {isSaved ? 'Saved' : 'Save Record'}
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex"><Printer className="mr-2 h-4 w-4" /> Print</Button>
            <Button variant="default" size="sm" onClick={handleDownload}>
              {user ? <Download className="mr-2 h-4 w-4" /> : <Lock className="mr-2 h-4 w-4" />}
              Download PDF
            </Button>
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
            <div className="prose prose-blue max-w-none prose-lg md:prose-xl leading-relaxed font-sans text-foreground/90 bg-slate-50/50 dark:bg-slate-900/20 p-6 md:p-10 rounded-xl border border-dashed relative overflow-hidden">
              {!user && (
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent z-10" />
              )}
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
        {/* Auth CTA Banner */}
        {!user ? (
          <Card className="bg-primary/5 border-primary/20 overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-6 p-6">
              <div className="p-4 bg-primary/10 rounded-full">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl font-bold">Unlock Full Archive Access</h3>
                <p className="text-muted-foreground">Student accounts receive unlimited downloads, marking schemes, and cloud-synced study lists.</p>
              </div>
              <LoginDialog>
                <Button size="lg" className="font-bold px-8">Sign Up Free</Button>
              </LoginDialog>
            </div>
          </Card>
        ) : (
          <div className="bg-green-500/5 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-green-500/10">
            <div className="text-center md:text-left flex items-center gap-4">
              <div className="h-10 w-10 bg-green-500/10 rounded-full flex items-center justify-center">
                <Unlock className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Premium Features Enabled</h4>
                <p className="text-sm text-muted-foreground">You have unrestricted access to this document and its associated marking schemes.</p>
              </div>
            </div>
            <Button variant="secondary" size="lg" className="whitespace-nowrap font-bold" onClick={() => toast.success('Marking scheme requested!')}>
              View Marking Scheme
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}