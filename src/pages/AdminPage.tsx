import React, { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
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
  RefreshCw,
  AlertTriangle,
  UserX,
  BookOpen,
  Layers,
  Inbox
} from 'lucide-react';
import { Question } from '@/data/mockArchive';
import { MOCK_ADMIN_USERS, USER_KPI_STATS } from '@/data/mockUsers';
export function AdminPage() {
  const user = useAuthStore(useShallow(s => s.user));
  const userEmail = user?.email;
  const questions = useArchiveStore(useShallow(s => s.questions));
  const subjects = useArchiveStore(useShallow(s => s.subjects));
  const addQuestion = useArchiveStore(s => s.addQuestion);
  const updateQuestion = useArchiveStore(s => s.updateQuestion);
  const deleteQuestion = useArchiveStore(s => s.deleteQuestion);
  const addSubject = useArchiveStore(s => s.addSubject);
  const deleteSubject = useArchiveStore(s => s.deleteSubject);
  const resetArchive = useArchiveStore(s => s.resetArchive);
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
    toast.success('Subject Registered', { description: `${newSubjectName} added to ${newSubjectLevel} curriculum.` });
    setNewSubjectName('');
  };
  const handleDeleteSubject = (level: AcademicLevel, name: string) => {
    const associatedPapers = questions.filter(q => q.level === level && q.subject === name);
    if (associatedPapers.length > 0) {
      toast.error('Cannot Delete Subject', {
        description: `There are ${associatedPapers.length} papers associated with this subject. Delete the papers first.`
      });
      return;
    }
    deleteSubject(level, name);
    toast.success('Subject Removed');
  };
  const handleSubmitPaper = (e: React.FormEvent) => {
    e.preventDefault();
    const yearNum = parseInt(formData.year);
    if (isNaN(yearNum) || yearNum < 1990 || yearNum > currentYear + 1) {
      toast.error('Invalid Academic Year');
      return;
    }
    if (!formData.subject || !formData.title || !formData.content) {
      toast.error('Missing Required Fields');
      return;
    }
    const newQ: Question = {
      id: `admin-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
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
  const handleLevelChange = (v: AcademicLevel) => {
    setFormData(p => ({ ...p, level: v, subject: '' }));
  };
  const handleEditClick = (q: Question) => {
    setEditFormData(JSON.parse(JSON.stringify(q)));
    setIsEditDialogOpen(true);
  };
  const handleUpdate = () => {
    if (editFormData) {
      if (isNaN(editFormData.year) || editFormData.year < 1990 || editFormData.year > currentYear + 1) {
        toast.error('Invalid Year');
        return;
      }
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
            <p className="text-muted-foreground">Manage global academic archives, marking schemes, and curricula.</p>
          </div>
          <div className="flex items-center gap-3">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-amber-600 border border-amber-200 bg-amber-50/50 hover:bg-amber-50 rounded-md transition-colors">
                  <RefreshCw className="h-4 w-4" /> Restore Defaults
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Confirm Full Restoration</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will wipe all custom modifications and restore the default dataset. 
                    <span className="block mt-2 font-bold text-destructive">WARNING: Administrative deletions are permanent and cannot be undone via this action if they were part of the core seed.</span>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => { resetArchive(); toast.success('Archive Re-initialized'); }}>Restore Master Data</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5 border-primary/20">Status: Operational</Badge>
          </div>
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
                <CardTitle className="text-lg">Full Archive Listing</CardTitle>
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
                      <TableHead>Marking Scheme</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredArchive.length > 0 ? (
                      filteredArchive.map((q) => (
                        <TableRow key={q.id}>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest bg-primary/5 border-primary/20">
                              {q.level}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">{q.year}</TableCell>
                          <TableCell className="text-sm">{q.subject}</TableCell>
                          <TableCell>
                            {q.answers ? (
                              <Badge variant="secondary" className="bg-green-100 text-green-700">Active</Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground border-dashed">Missing</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon" onClick={() => handleEditClick(q)} className="h-8 w-8"><Pencil className="h-4 w-4" /></Button>
                              <Button variant="ghost" size="icon" onClick={() => { setDeletingQuestionId(q.id); setIsDeleteDialogOpen(true); }} className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={5} className="h-24 text-center">No results found.</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
          <TabsContent value="add">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5 text-primary" /> Publish New Paper</CardTitle>
                <CardDescription>Source subjects from the live registry below.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitPaper} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Academic Level</Label>
                      <Select value={formData.level} onValueChange={handleLevelChange}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="JHS">Junior High (BECE)</SelectItem>
                          <SelectItem value="SHS">Senior High (WASSCE)</SelectItem>
                          <SelectItem value="NOVDEC">Private (NOV/DEC)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Subject</Label>
                      <Select value={formData.subject} onValueChange={(v) => setFormData(p => ({...p, subject: v}))}>
                        <SelectTrigger><SelectValue placeholder={availableSubjectsForNewPaper.length > 0 ? "Select from registry" : "No subjects available"} /></SelectTrigger>
                        <SelectContent>
                          {availableSubjectsForNewPaper.length > 0 ? (
                            availableSubjectsForNewPaper.map((sub) => (
                              <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                            ))
                          ) : (
                            <SelectItem value="none" disabled>Please add subjects in registry</SelectItem>
                          )}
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
                    <Label className="flex items-center gap-2"><Key className="h-4 w-4" /> Marking Scheme</Label>
                    <Textarea className="min-h-[150px] font-mono text-sm" value={formData.answers} onChange={(e) => setFormData(p => ({...p, answers: e.target.value}))} />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg font-bold">Deploy to Global Archive</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="curriculum" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5 text-primary" /> Subject Registry</CardTitle>
                <CardDescription>Manage the available subjects across all academic levels. Changes persist locally.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <form onSubmit={handleAddSubject} className="flex flex-col sm:flex-row gap-4 p-4 bg-muted/50 rounded-xl border border-dashed border-primary/20">
                  <div className="w-full sm:w-48">
                    <Select value={newSubjectLevel} onValueChange={(v) => setNewSubjectLevel(v as AcademicLevel)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="JHS">JHS</SelectItem>
                        <SelectItem value="SHS">SHS</SelectItem>
                        <SelectItem value="NOVDEC">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Input placeholder="New subject name (e.g. Auto Mechanics)..." value={newSubjectName} onChange={(e) => setNewSubjectName(e.target.value)} className="flex-1" />
                  <Button type="submit" className="shrink-0"><PlusCircle className="mr-2 h-4 w-4" /> Register Subject</Button>
                </form>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(['JHS', 'SHS', 'NOVDEC'] as AcademicLevel[]).map((level) => (
                    <div key={level} className="space-y-3">
                      <div className="flex items-center justify-between border-b pb-2">
                        <h3 className="font-bold flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> {level}</h3>
                        <Badge variant="secondary">{subjects[level]?.length || 0}</Badge>
                      </div>
                      <ScrollArea className="h-[400px] pr-4">
                        <div className="space-y-1.5">
                          {subjects[level] && subjects[level].length > 0 ? (
                            subjects[level].map((sub) => (
                              <div key={sub} className="group flex items-center justify-between p-2 rounded-md hover:bg-muted transition-colors border border-transparent hover:border-border">
                                <span className="text-sm truncate mr-2">{sub}</span>
                                <button onClick={() => handleDeleteSubject(level, sub)} className="opacity-0 group-hover:opacity-100 p-1 hover:text-destructive transition-all">
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))
                          ) : (
                            <div className="flex flex-col items-center justify-center py-10 text-muted-foreground opacity-50">
                              <Inbox className="h-8 w-8 mb-2" />
                              <p className="text-xs">No subjects registered</p>
                            </div>
                          )}
                        </div>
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
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="p-6 rounded-lg border bg-card/50 flex flex-col gap-2">
                    <Users className="h-6 w-6 text-primary" /><span className="text-2xl font-bold">{MOCK_ADMIN_USERS.length}</span><p className="text-sm text-muted-foreground">Total Enrolled</p>
                  </div>
                  <div className="p-6 rounded-lg border bg-card/50 flex flex-col gap-2">
                    <Zap className="h-6 w-6 text-amber-500" /><span className="text-2xl font-bold">{USER_KPI_STATS.activeToday}</span><p className="text-sm text-muted-foreground">Active Sessions</p>
                  </div>
                  <div className="p-6 rounded-lg border bg-card/50 flex flex-col gap-2">
                    <CheckCircle2 className="h-6 w-6 text-green-500" /><span className="text-2xl font-bold">{USER_KPI_STATS.newToday}</span><p className="text-sm text-muted-foreground">New Today</p>
                  </div>
                </div>
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.slice(0, 8).map(u => (
                        <TableRow key={u.id}>
                          <TableCell>{u.name}</TableCell>
                          <TableCell>{u.email}</TableCell>
                          <TableCell className="text-right"><Button variant="ghost" size="sm">Audit</Button></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <Dialog open={isEditDialogOpen} onOpenChange={(open) => { setIsEditDialogOpen(open); if (!open) setEditFormData(null); }}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Edit Archive Record</DialogTitle></DialogHeader>
            {editFormData && (
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select value={editFormData.subject} onValueChange={(v) => setEditFormData({...editFormData, subject: v})}>
                      <SelectTrigger><SelectValue placeholder="Select from registry" /></SelectTrigger>
                      <SelectContent>
                        {subjects[editFormData.level]?.length > 0 ? (
                          subjects[editFormData.level].map((sub) => (
                            <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                          ))
                        ) : (
                          <SelectItem value="none" disabled>Registry empty</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2"><Label>Year</Label><Input value={editFormData.year.toString()} onChange={(e) => setEditFormData({...editFormData, year: parseInt(e.target.value.replace(/\D/g, '')) || 0})} /></div>
                </div>
                <div className="space-y-2"><Label>Title</Label><Input value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} /></div>
                <div className="space-y-2"><Label>Content</Label><Textarea className="min-h-[300px]" value={editFormData.content} onChange={(e) => setEditFormData({...editFormData, content: e.target.value})} /></div>
                <div className="space-y-2"><Label>Scheme</Label><Textarea className="min-h-[200px] font-mono text-xs" value={editFormData.answers || ''} onChange={(e) => setEditFormData({...editFormData, answers: e.target.value})} /></div>
              </div>
            )}
            <DialogFooter><Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Discard</Button><Button onClick={handleUpdate}>Synchronize Changes</Button></DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Permanent Deletion</AlertDialogTitle>
              <AlertDialogDescription>This will remove the paper from the global database. This action is irreversible.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => { if (deletingQuestionId) deleteQuestion(deletingQuestionId); setIsDeleteDialogOpen(false); toast.success('Record Purged'); }} className="bg-destructive">Purge Record</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
}