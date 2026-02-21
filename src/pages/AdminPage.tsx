import React, { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/use-auth-store';
import { useArchiveStore, AcademicLevel } from '@/store/use-archive-store';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription } from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SEO } from '@/components/SEO';
import { toast } from 'sonner';
import {
  PlusCircle,
  ShieldCheck,
  Search,
  Pencil,
  Trash2,
  Users,
  Calendar,
  Activity,
  UserCheck,
  UserPlus,
  BarChart3,
  FileSearch
} from 'lucide-react';
import { Question } from '@/data/mockArchive';
import { MOCK_ADMIN_USERS, USER_KPI_STATS } from '@/data/mockUsers';
export function AdminPage() {
  const userEmail = useAuthStore(s => s.user?.email);
  const questions = useArchiveStore(useShallow(s => s.questions));
  const subjects = useArchiveStore(useShallow(s => s.subjects));
  const addQuestion = useArchiveStore(s => s.addQuestion);
  const updateQuestion = useArchiveStore(s => s.updateQuestion);
  const deleteQuestion = useArchiveStore(s => s.deleteQuestion);
  const addSubject = useArchiveStore(s => s.addSubject);
  const deleteSubject = useArchiveStore(s => s.deleteSubject);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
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
  const filteredStudents = useMemo(() => {
    const search = studentSearch.toLowerCase();
    return MOCK_ADMIN_USERS.filter(u => 
      u.name.toLowerCase().includes(search) || 
      u.email.toLowerCase().includes(search)
    );
  }, [studentSearch]);
  if (userEmail !== 'admin@example.com') {
    return <Navigate to="/" replace />;
  }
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
      <SEO title="Archive Management | Franko Passco Admin" noindex={true} />
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold flex items-center gap-2 text-foreground">
              <ShieldCheck className="h-8 w-8 text-primary" /> Franko Passco Admin Control
            </h1>
            <p className="text-muted-foreground">Manage global academic archives and curricula.</p>
          </div>
          <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5 border-primary/20">System Status: Optimal</Badge>
        </div>
        <Tabs defaultValue="directory" className="w-full">
          <TabsList className="grid w-full md:w-[800px] grid-cols-4 mb-8">
            <TabsTrigger value="directory">Directory</TabsTrigger>
            <TabsTrigger value="add">Publish Paper</TabsTrigger>
            <TabsTrigger value="curriculum">Registry</TabsTrigger>
            <TabsTrigger value="users">Students</TabsTrigger>
          </TabsList>
          <TabsContent value="directory" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-lg">Archive Records</CardTitle>
                  <CardDescription>Management of {questions.length} total educational documents.</CardDescription>
                </div>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Filter records..." className="pl-9" value={archiveSearch} onChange={(e) => setArchiveSearch(e.target.value)} />
                </div>
              </CardHeader>
              <ScrollArea className="h-[600px] border-t">
                <Table>
                  <TableHeader className="sticky top-0 bg-background z-10 shadow-sm">
                    <TableRow>
                      <TableHead>Level</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredArchive.map((q) => (
                      <TableRow key={q.id}>
                        <TableCell><Badge variant="secondary" className="text-[10px] font-bold">{q.level}</Badge></TableCell>
                        <TableCell className="font-medium">{q.year}</TableCell>
                        <TableCell className="text-sm font-medium">{q.subject}</TableCell>
                        <TableCell>
                          {q.answers ? <Badge className="bg-green-100 text-green-700">Scheme Linked</Badge> : <Badge variant="outline" className="text-muted-foreground">Draft</Badge>}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2 items-center">
                            <Button variant="ghost" size="icon" onClick={() => { setEditFormData({ ...q }); setIsEditDialogOpen(true); }} className="h-8 w-8 hover:bg-primary/10 hover:text-primary"><Pencil className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => { setDeletingQuestionId(q.id); setIsDeleteDialogOpen(true); }} className="h-8 w-8 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredArchive.length === 0 && (
                  <div className="py-20 text-center text-muted-foreground flex flex-col items-center gap-2">
                    <FileSearch className="h-8 w-8 opacity-20" />
                    <p>No archive records match your search criteria.</p>
                  </div>
                )}
              </ScrollArea>
            </Card>
          </TabsContent>
          <TabsContent value="add">
            <Card className="max-w-4xl mx-auto shadow-sm">
              <CardHeader><CardTitle>Publish New Academic Document</CardTitle></CardHeader>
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
                      <Label>Subject Area</Label>
                      <Select value={formData.subject} onValueChange={(v) => setFormData(p => ({...p, subject: v}))}>
                        <SelectTrigger><SelectValue placeholder="Choose subject..." /></SelectTrigger>
                        <SelectContent>
                          {availableSubjectsForNewPaper.map((sub) => (
                            <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Examination Year</Label>
                      <Input value={formData.year} onChange={(e) => setFormData(p => ({...p, year: e.target.value.replace(/\D/g, '')}))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Official Title</Label>
                      <Input placeholder="e.g. 2024 WASSCE Core Mathematics P1" value={formData.title} onChange={(e) => setFormData(p => ({...p, title: e.target.value}))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Primary Question Content</Label>
                    <Textarea className="min-h-[200px] font-sans" value={formData.content} onChange={(e) => setFormData(p => ({...p, content: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label>Marking Scheme / Answers</Label>
                    <Textarea className="min-h-[150px] font-mono text-sm bg-muted/20" value={formData.answers} onChange={(e) => setFormData(p => ({...p, answers: e.target.value}))} />
                  </div>
                  <Button type="submit" className="w-full font-bold h-12">Deploy to Global Archive</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users" className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-primary/5 border-primary/10">
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2 font-bold uppercase text-[10px]">
                    <Users className="h-3 w-3" /> Total Enrolled
                  </CardDescription>
                  <CardTitle className="text-2xl font-black">{USER_KPI_STATS.totalUsers}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-green-50/50 border-green-100">
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2 font-bold uppercase text-[10px] text-green-600">
                    <UserCheck className="h-3 w-3" /> Active Today
                  </CardDescription>
                  <CardTitle className="text-2xl font-black">{USER_KPI_STATS.activeToday}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-blue-50/50 border-blue-100">
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2 font-bold uppercase text-[10px] text-blue-600">
                    <UserPlus className="h-3 w-3" /> New Registrations
                  </CardDescription>
                  <CardTitle className="text-2xl font-black">{USER_KPI_STATS.newToday}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-yellow-50/50 border-yellow-100">
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2 font-bold uppercase text-[10px] text-yellow-600">
                    <BarChart3 className="h-3 w-3" /> Completion Rate
                  </CardDescription>
                  <CardTitle className="text-2xl font-black">{USER_KPI_STATS.completionRate}</CardTitle>
                </CardHeader>
              </Card>
            </div>
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-lg">Student Engagement Registry</CardTitle>
                  <CardDescription>Activity tracking for verified platform users.</CardDescription>
                </div>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search students..." className="pl-9" value={studentSearch} onChange={(e) => setStudentSearch(e.target.value)} />
                </div>
              </CardHeader>
              <div className="border-t">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Academic Email</TableHead>
                      <TableHead><div className="flex items-center gap-1"><Activity className="h-3 w-3" /> Solved</div></TableHead>
                      <TableHead><div className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Joined</div></TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map(u => (
                      <TableRow key={u.id}>
                        <TableCell className="font-bold">{u.name}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono text-[10px]">{u.papersSolved} Records</Badge>
                        </TableCell>
                        <TableCell className="text-xs">{u.joinedDate}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={u.status === 'Active' ? 'default' : 'secondary'} className={u.status === 'Active' ? 'bg-green-500' : ''}>
                            {u.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredStudents.length === 0 && (
                  <div className="py-20 text-center text-muted-foreground">
                    <p>No students match the filter "{studentSearch}".</p>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
            <div className="p-6 border-b">
              <DialogTitle className="text-xl font-black">Edit Academic Record</DialogTitle>
              <DialogDescription>Synchronizing global changes for "{editFormData?.title}".</DialogDescription>
            </div>
            {editFormData && (
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Document Title</Label>
                    <Input value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Question Metadata Content</Label>
                    <Textarea className="min-h-[300px] font-sans leading-relaxed" value={editFormData.content} onChange={(e) => setEditFormData({...editFormData, content: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Official Marking Scheme</Label>
                    <Textarea className="min-h-[200px] font-mono text-sm bg-muted/50" value={editFormData.answers || ''} onChange={(e) => setEditFormData({...editFormData, answers: e.target.value})} />
                  </div>
                </div>
              </ScrollArea>
            )}
            <div className="p-6 border-t flex justify-end gap-3 bg-muted/20">
              <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleUpdate} className="px-8 font-bold">Deploy Changes</Button>
            </div>
          </DialogContent>
        </Dialog>
        {/* Delete Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Permanent Deletion Warning</AlertDialogTitle>
              <AlertDialogDescription>This operation cannot be reversed. The record will be purged from the Franko Passco global archive library.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => { if (deletingQuestionId) deleteQuestion(deletingQuestionId); setIsDeleteDialogOpen(false); toast.success('Record Purged'); }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Confirm Purge</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
}