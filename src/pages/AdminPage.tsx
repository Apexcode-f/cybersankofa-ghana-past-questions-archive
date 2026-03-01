import React, { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/use-auth-store';
import { useArchiveStore } from '@/store/use-archive-store';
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
  AlertTriangle
} from 'lucide-react';
import { Question, SUBJECTS } from '@/data/mockArchive';
import { MOCK_ADMIN_USERS, USER_KPI_STATS } from '@/data/mockUsers';
type AcademicLevel = 'JHS' | 'SHS' | 'NOVDEC';
export function AdminPage() {
  const user = useAuthStore(useShallow(s => s.user));
  const userEmail = user?.email;
  const questions = useArchiveStore(useShallow(s => s.questions));
  const addQuestion = useArchiveStore(s => s.addQuestion);
  const updateQuestion = useArchiveStore(s => s.updateQuestion);
  const deleteQuestion = useArchiveStore(s => s.deleteQuestion);
  const resetArchive = useArchiveStore(s => s.resetArchive);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deletingQuestionId, setDeletingQuestionId] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<Question | null>(null);
  const [formData, setFormData] = useState({
    level: 'SHS' as AcademicLevel,
    subject: '',
    year: new Date().getFullYear(),
    title: '',
    content: '',
    answers: ''
  });
  const availableSubjects = useMemo(() => {
    return SUBJECTS[formData.level] || [];
  }, [formData.level]);
  const filteredArchive = useMemo(() => {
    return questions.filter(q =>
      q.title.toLowerCase().includes(archiveSearch.toLowerCase()) ||
      q.subject.toLowerCase().includes(archiveSearch.toLowerCase()) ||
      q.year.toString().includes(archiveSearch)
    );
  }, [questions, archiveSearch]);
  const filteredUsers = useMemo(() => {
    return MOCK_ADMIN_USERS.filter(u =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase())
    );
  }, [userSearch]);
  if (userEmail !== 'admin@example.com') {
    return <Navigate to="/" replace />;
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.title || !formData.content) {
      toast.error('Missing Fields');
      return;
    }
    const newQ: Question = {
      id: `admin-${Date.now()}`,
      level: formData.level,
      subject: formData.subject,
      year: Number(formData.year),
      title: formData.title,
      content: formData.content,
      answers: formData.answers
    };
    addQuestion(newQ);
    toast.success('Question Archived');
    setFormData({ level: 'SHS', subject: '', year: new Date().getFullYear(), title: '', content: '', answers: '' });
  };
  const handleLevelChange = (v: AcademicLevel) => {
    setFormData(p => ({ ...p, level: v, subject: '' }));
  };
  const handleEditClick = (q: Question) => {
    setEditFormData(q);
    setIsEditDialogOpen(true);
  };
  const handleUpdate = () => {
    if (editFormData) {
      updateQuestion(editFormData.id, editFormData);
      setIsEditDialogOpen(false);
      setEditFormData(null);
      toast.success('Question Updated');
    }
  };
  const handleDeleteConfirm = () => {
    if (deletingQuestionId) {
      deleteQuestion(deletingQuestionId);
      setIsDeleteDialogOpen(false);
      setDeletingQuestionId(null);
      toast.success('Question Deleted');
    }
  };
  const handleRestoreDefaults = () => {
    resetArchive();
    toast.success('Archive Restored', { description: 'All records have been reset to high-fidelity defaults.' });
  };
  return (
    <AppLayout hideSidebar>
      <SEO
        title="Archive Management | Admin Portal"
        description="Internal administration portal for managing CyberSankofa academic records."
        noindex={true}
      />
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-primary" /> Admin Control Panel
            </h1>
            <p className="text-muted-foreground">Manage global academic archives and marking schemes.</p>
          </div>
          <div className="flex items-center gap-3">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="text-amber-600 border-amber-200 bg-amber-50/50 hover:bg-amber-50">
                  <RefreshCw className="h-4 w-4 mr-2" /> Restore Defaults
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" /> Confirm Restoration
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will wipe all custom changes and restore the 2015-2024 high-fidelity dataset. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleRestoreDefaults} className="bg-amber-600 hover:bg-amber-700">Restore Now</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5">System Status: Operational</Badge>
          </div>
        </div>
        <Tabs defaultValue="directory" className="w-full">
          <TabsList className="grid w-full md:w-[600px] grid-cols-3 mb-8">
            <TabsTrigger value="directory">Archive Directory</TabsTrigger>
            <TabsTrigger value="add">Add Paper</TabsTrigger>
            <TabsTrigger value="users">Users Overview</TabsTrigger>
          </TabsList>
          <TabsContent value="directory" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg">Full Archive Listing</CardTitle>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-9" value={archiveSearch} onChange={(e) => setArchiveSearch(e.target.value)} />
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
                    {filteredArchive.map((q) => (
                      <TableRow key={q.id}>
                        <TableCell><Badge variant="outline" className="text-[10px]">{q.level}</Badge></TableCell>
                        <TableCell className="font-medium">{q.year}</TableCell>
                        <TableCell className="text-sm">{q.subject}</TableCell>
                        <TableCell>
                          {q.answers ? (
                            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                              <CheckCircle2 className="h-3 w-3 mr-1" /> Linked
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-muted-foreground">Missing</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleEditClick(q)} className="h-8 w-8">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => { setDeletingQuestionId(q.id); setIsDeleteDialogOpen(true); }} className="h-8 w-8 text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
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
                <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5" /> Publish New Paper</CardTitle>
                <CardDescription>Records added here will be immediately available to all students.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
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
                        <SelectTrigger><SelectValue placeholder="Select a subject" /></SelectTrigger>
                        <SelectContent>
                          {availableSubjects.map((sub) => (
                            <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2"><Label>Year</Label><Input type="number" value={formData.year} onChange={(e) => setFormData(p => ({...p, year: parseInt(e.target.value)}))} /></div>
                    <div className="space-y-2"><Label>Title</Label><Input placeholder="e.g. 2024 WASSCE Biology P1" value={formData.title} onChange={(e) => setFormData(p => ({...p, title: e.target.value}))} /></div>
                  </div>
                  <div className="space-y-2">
                    <Label>Examination Text</Label>
                    <Textarea className="min-h-[200px]" placeholder="Enter questions here..." value={formData.content} onChange={(e) => setFormData(p => ({...p, content: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2"><Key className="h-4 w-4" /> Marking Scheme / Answers</Label>
                    <Textarea className="min-h-[150px] font-mono" placeholder="Q1: A\nQ2: B..." value={formData.answers} onChange={(e) => setFormData(p => ({...p, answers: e.target.value}))} />
                  </div>
                  <Button type="submit" className="w-full h-12">Deploy to Archive</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg">Users Overview</CardTitle>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search users..." className="pl-9" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2 p-6 rounded-lg border bg-card">
                    <div className="flex items-center gap-2">
                      <Users className="h-6 w-6 text-primary" />
                      <span className="text-2xl font-bold">{MOCK_ADMIN_USERS.length}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                  </div>
                  <div className="space-y-2 p-6 rounded-lg border bg-card">
                    <div className="flex items-center gap-2">
                      <Zap className="h-6 w-6 text-primary" />
                      <span className="text-2xl font-bold">{USER_KPI_STATS.activeToday}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Active Today</p>
                  </div>
                  <div className="space-y-2 p-6 rounded-lg border bg-card">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                      <span className="text-2xl font-bold">{USER_KPI_STATS.newToday}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">New Today</p>
                  </div>
                </div>
                <div className="mt-8">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.slice(0, 5).map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.status === 'Active' ? "default" : "secondary"}>
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              <Pencil className="h-4 w-4 mr-1" />
                              Manage
                            </Button>
                          </TableCell>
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
            <DialogHeader>
              <DialogTitle>Edit Archive Record</DialogTitle>
              <DialogDescription>Update the selected archive record, including examination content and marking scheme.</DialogDescription>
            </DialogHeader>
            {editFormData && (
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select value={editFormData.subject} onValueChange={(v) => setEditFormData({...editFormData, subject: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {(SUBJECTS[editFormData.level] || []).map((sub) => (
                          <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2"><Label>Year</Label><Input type="number" value={editFormData.year} onChange={(e) => setEditFormData({...editFormData, year: parseInt(e.target.value)})} /></div>
                </div>
                <div className="space-y-2"><Label>Title</Label><Input value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} /></div>
                <div className="space-y-2"><Label>Examination Content</Label><Textarea className="min-h-[300px]" value={editFormData.content} onChange={(e) => setEditFormData({...editFormData, content: e.target.value})} /></div>
                <div className="space-y-2"><Label>Marking Scheme</Label><Textarea className="min-h-[200px] font-mono" value={editFormData.answers || ''} onChange={(e) => setEditFormData({...editFormData, answers: e.target.value})} /></div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleUpdate}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Delete Record?</AlertDialogTitle><AlertDialogDescription>This will remove the paper and its marking scheme permanently.</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsDeleteDialogOpen(false)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
}