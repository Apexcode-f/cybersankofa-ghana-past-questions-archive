import React, { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/use-auth-store';
import { useArchiveStore, AcademicLevel } from '@/store/use-archive-store';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SEO } from '@/components/SEO';
import { toast } from 'sonner';
import {
  PlusCircle,
  ShieldCheck,
  Search,
  Users,
  Zap,
  CheckCircle2,
  Pencil,
  Trash2,
  Key,
  BookOpen,
  Layers,
  Inbox
} from 'lucide-react';
import { Question } from '@/data/mockArchive';
import { MOCK_ADMIN_USERS, USER_KPI_STATS } from '@/data/mockUsers';
export function AdminPage() {
  const user = useAuthStore(s => s.user);
  const userEmail = user?.email;
  const questions = useArchiveStore(s => s.questions);
  const subjects = useArchiveStore(s => s.subjects);
  const addQuestion = useArchiveStore(s => s.addQuestion);
  const updateQuestion = useArchiveStore(s => s.updateQuestion);
  const deleteQuestion = useArchiveStore(s => s.deleteQuestion);
  const addSubject = useArchiveStore(s => s.addSubject);
  const deleteSubject = useArchiveStore(s => s.deleteSubject);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectLevel, setNewSubjectLevel] = useState<AcademicLevel>('SHS');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deletingQuestionId, setDeletingQuestionId] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<Question | null>(null);
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({
    level: 'SHS' as AcademicLevel,
    subject: '',
    year: currentYear.toString(),
    title: '',
    content: '',
    answers: ''
  });
  const availableSubjectsForNewPaper = useMemo(() => {
    return subjects[formData.level] || [];
  }, [subjects, formData.level]);
  const filteredArchive = useMemo(() => {
    const search = archiveSearch.toLowerCase();
    return questions.filter(q =>
      q.title.toLowerCase().includes(search) ||
      q.subject.toLowerCase().includes(search) ||
      q.year.toString().includes(search)
    );
  }, [questions, archiveSearch]);
  const filteredUsers = useMemo(() => {
    const search = userSearch.toLowerCase();
    return MOCK_ADMIN_USERS.filter(u =>
      u.name.toLowerCase().includes(search) ||
      u.email.toLowerCase().includes(search)
    );
  }, [userSearch]);
  if (userEmail !== 'admin@example.com') {
    return <Navigate to="/" replace />;
  }
  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjectName.trim()) {
      toast.error('Subject name is required');
      return;
    }
    addSubject(newSubjectLevel, newSubjectName.trim());
    toast.success('Subject Registered');
    setNewSubjectName('');
  };
  const handleDeleteSubject = (level: AcademicLevel, name: string) => {
    const associatedPapers = questions.filter(q => q.level === level && q.subject === name);
    if (associatedPapers.length > 0) {
      toast.error('Cannot Delete Subject', {
        description: `Delete associated ${associatedPapers.length} papers first.`
      });
      return;
    }
    deleteSubject(level, name);
    toast.success('Subject Removed');
  };
  const handleSubmitPaper = (e: React.FormEvent) => {
    e.preventDefault();
    const yearNum = parseInt(formData.year);
    if (isNaN(yearNum) || yearNum < 1990) {
      toast.error('Invalid Academic Year');
      return;
    }
    if (!formData.subject || !formData.title || !formData.content) {
      toast.error('Missing Required Fields');
      return;
    }
    const newQ: Question = {
      id: `admin-${Date.now()}`,
      level: formData.level,
      subject: formData.subject,
      year: yearNum,
      title: formData.title,
      content: formData.content,
      answers: formData.answers
    };
    addQuestion(newQ);
    toast.success('Question Archived Successfully');
    setFormData(prev => ({ ...prev, subject: '', title: '', content: '', answers: '' }));
  };
  const handleEditClick = (q: Question) => {
    setEditFormData({ ...q });
    setIsEditDialogOpen(true);
  };
  const handleUpdate = () => {
    if (editFormData) {
      updateQuestion(editFormData.id, editFormData);
      setIsEditDialogOpen(false);
      setEditFormData(null);
      toast.success('Record Synchronized');
    }
  };
  return (
    <AppLayout hideSidebar>
      <SEO title="Archive Management | Admin Portal" noindex={true} />
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold flex items-center gap-2 text-foreground">
              <ShieldCheck className="h-8 w-8 text-primary" /> Admin Control Panel
            </h1>
            <p className="text-muted-foreground">Manage global academic archives and curricula.</p>
          </div>
          <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5 border-primary/20">Status: Operational</Badge>
        </div>
        <Tabs defaultValue="directory" className="w-full">
          <TabsList className="grid w-full md:w-[800px] grid-cols-4 mb-8">
            <TabsTrigger value="directory">Directory</TabsTrigger>
            <TabsTrigger value="add">Publish Paper</TabsTrigger>
            <TabsTrigger value="curriculum">Subject Registry</TabsTrigger>
            <TabsTrigger value="users">Security</TabsTrigger>
          </TabsList>
          <TabsContent value="directory" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg">Archive Records</CardTitle>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Filter records..." className="pl-9" value={archiveSearch} onChange={(e) => setArchiveSearch(e.target.value)} />
                </div>
              </CardHeader>
              <div className="border-t overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Level</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Scheme</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredArchive.map((q) => (
                      <TableRow key={q.id}>
                        <TableCell><Badge variant="outline">{q.level}</Badge></TableCell>
                        <TableCell>{q.year}</TableCell>
                        <TableCell className="text-sm">{q.subject}</TableCell>
                        <TableCell>
                          {q.answers ? <Badge className="bg-green-100 text-green-700">Yes</Badge> : <Badge variant="outline">No</Badge>}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleEditClick(q)} className="h-8 w-8"><Pencil className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => { setDeletingQuestionId(q.id); setIsDeleteDialogOpen(true); }} className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
          <TabsContent value="add">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>Publish New Paper</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitPaper} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Academic Level</Label>
                      <Select value={formData.level} onValueChange={(v: AcademicLevel) => setFormData(p => ({...p, level: v, subject: ''}))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="JHS">JHS (BECE)</SelectItem>
                          <SelectItem value="SHS">SHS (WASSCE)</SelectItem>
                          <SelectItem value="NOVDEC">Private (NOV/DEC)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Subject</Label>
                      <Select value={formData.subject} onValueChange={(v) => setFormData(p => ({...p, subject: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                        <SelectContent>
                          {availableSubjectsForNewPaper.map((sub) => (
                            <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Year</Label>
                      <Input value={formData.year} onChange={(e) => setFormData(p => ({...p, year: e.target.value.replace(/\D/g, '')}))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input placeholder="e.g. 2024 WASSCE Biology P1" value={formData.title} onChange={(e) => setFormData(p => ({...p, title: e.target.value}))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Question Content</Label>
                    <Textarea className="min-h-[200px]" value={formData.content} onChange={(e) => setFormData(p => ({...p, content: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label>Marking Scheme</Label>
                    <Textarea className="min-h-[150px] font-mono text-sm" value={formData.answers} onChange={(e) => setFormData(p => ({...p, answers: e.target.value}))} />
                  </div>
                  <Button type="submit" className="w-full">Deploy to Archive</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="curriculum" className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Curriculum Manager</CardTitle></CardHeader>
              <CardContent className="space-y-8">
                <form onSubmit={handleAddSubject} className="flex gap-4">
                  <Select value={newSubjectLevel} onValueChange={(v: AcademicLevel) => setNewSubjectLevel(v)}>
                    <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JHS">JHS</SelectItem>
                      <SelectItem value="SHS">SHS</SelectItem>
                      <SelectItem value="NOVDEC">Private</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Subject name..." value={newSubjectName} onChange={(e) => setNewSubjectName(e.target.value)} className="flex-1" />
                  <Button type="submit"><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                </form>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(['JHS', 'SHS', 'NOVDEC'] as AcademicLevel[]).map((lvl) => (
                    <div key={lvl} className="space-y-2">
                      <h3 className="font-bold border-b pb-1">{lvl}</h3>
                      <ScrollArea className="h-64 border rounded-md p-2">
                        {(subjects[lvl] || []).map((s) => (
                          <div key={s} className="flex items-center justify-between text-sm py-1">
                            <span>{s}</span>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => handleDeleteSubject(lvl, s)}><Trash2 className="h-3 w-3" /></Button>
                          </div>
                        ))}
                      </ScrollArea>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users">
            <Card>
              <CardHeader><CardTitle>Student Directory</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Email</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MOCK_ADMIN_USERS.map(u => (
                      <TableRow key={u.id}>
                        <TableCell>{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader><DialogTitle>Edit Record</DialogTitle></DialogHeader>
            {editFormData && (
              <div className="space-y-4 py-4">
                <Input value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} />
                <Textarea className="min-h-[200px]" value={editFormData.content} onChange={(e) => setEditFormData({...editFormData, content: e.target.value})} />
                <Textarea className="min-h-[150px]" value={editFormData.answers || ''} onChange={(e) => setEditFormData({...editFormData, answers: e.target.value})} />
              </div>
            )}
            <DialogFooter><Button onClick={handleUpdate}>Save Changes</Button></DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Delete Permanently?</AlertDialogTitle></AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => { if (deletingQuestionId) deleteQuestion(deletingQuestionId); setIsDeleteDialogOpen(false); toast.success('Purged'); }} className="bg-destructive">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
}