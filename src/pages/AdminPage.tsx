import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/use-auth-store';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Database, PlusCircle, FileCheck, AlertTriangle, ShieldCheck } from 'lucide-react';
import { PAST_QUESTIONS, Question } from '@/data/mockArchive';
export function AdminPage() {
  const userEmail = useAuthStore((s) => s.user?.email);
  const [newQuestions, setNewQuestions] = useState<Question[]>([]);
  // Local form state
  const [formData, setFormData] = useState({
    level: 'SHS' as const,
    subject: '',
    year: new Date().getFullYear(),
    title: '',
    content: '',
    difficulty: 'Medium' as const
  });
  if (userEmail !== 'admin@example.com') {
    return <Navigate to="/" replace />;
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.title || !formData.content) {
      toast.error('Missing Fields', { description: 'Please fill in all required question details.' });
      return;
    }
    const newQ: Question = {
      id: `admin-${Date.now()}`,
      level: formData.level as any,
      subject: formData.subject,
      year: Number(formData.year),
      title: formData.title,
      content: formData.content,
      difficulty: formData.difficulty as any
    };
    setNewQuestions([newQ, ...newQuestions]);
    toast.success('Question Archived', { description: `${formData.title} has been added to the local repository.` });
    // Reset partial form
    setFormData({ ...formData, title: '', content: '' });
  };
  return (
    <AppLayout hideSidebar>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-primary" /> Admin Control Panel
            </h1>
            <p className="text-muted-foreground">Internal tool for academic archive management.</p>
          </div>
          <div className="flex gap-4">
            <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5">
              Archive Size: {PAST_QUESTIONS.length + newQuestions.length}
            </Badge>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Submission Form */}
          <Card className="lg:col-span-1 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlusCircle className="h-5 w-5 text-primary" /> Contribute Paper
              </CardTitle>
              <CardDescription>Add new past question data.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Academic Level</Label>
                  <Select onValueChange={(val) => setFormData({...formData, level: val as any})} defaultValue={formData.level}>
                    <SelectTrigger><SelectValue placeholder="Select Level" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JHS">Junior High (BECE)</SelectItem>
                      <SelectItem value="SHS">Senior High (WASSCE)</SelectItem>
                      <SelectItem value="NOVDEC">Private (NOV/DEC)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input placeholder="e.g. Core Math" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Year</Label>
                    <Input type="number" value={formData.year} onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Paper Title</Label>
                  <Input placeholder="e.g. 2024 Mock P1" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Difficulty</Label>
                  <Select onValueChange={(val) => setFormData({...formData, difficulty: val as any})} defaultValue={formData.difficulty}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Content Body</Label>
                  <Textarea 
                    className="min-h-[200px] font-mono text-xs" 
                    placeholder="Enter examination text here..." 
                    value={formData.content} 
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                  />
                </div>
                <Button type="submit" className="w-full">Publish to Archive</Button>
              </form>
            </CardContent>
          </Card>
          {/* Recently Added */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-green-50/30 border-green-200">
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2"><FileCheck className="h-4 w-4 text-green-600" /> Live Database</CardDescription>
                  <CardTitle className="text-2xl text-green-700">{PAST_QUESTIONS.length} Papers</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-blue-50/30 border-blue-200">
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2"><Database className="h-4 w-4 text-blue-600" /> Pending Review</CardDescription>
                  <CardTitle className="text-2xl text-blue-700">{newQuestions.length} Pending</CardTitle>
                </CardHeader>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Session Additions</CardTitle>
                <CardDescription>Questions added during this administrative session.</CardDescription>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {newQuestions.length > 0 ? (
                    newQuestions.map((q) => (
                      <TableRow key={q.id}>
                        <TableCell className="font-medium">{q.title}</TableCell>
                        <TableCell><Badge variant="outline">{q.level}</Badge></TableCell>
                        <TableCell>{q.subject}</TableCell>
                        <TableCell className="text-right">
                          <Badge className="bg-green-500">Live</Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                        No new additions in this session.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
            <div className="p-4 rounded-lg border-2 border-dashed border-amber-200 bg-amber-50/50 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div className="text-sm text-amber-800">
                <p className="font-bold">Administrative Notice</p>
                <p>Data submitted via this panel is currently persisted only for the current browser session. Connect to Cloudflare R2 for permanent storage in Phase 10.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}