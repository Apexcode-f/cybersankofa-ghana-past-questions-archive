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
  AlertTriangle,
  UserX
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
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({
    level: 'SHS' as AcademicLevel,
    subject: '',
    year: currentYear.toString(),
    title: '',
    content: '',
    answers: ''
  });
  const availableSubjects = useMemo(() => {
    return SUBJECTS[formData.level] || [];
  }, [formData.level]);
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
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const yearNum = parseInt(formData.year);
    if (isNaN(yearNum) || yearNum < 1990 || yearNum > currentYear + 1) {
      toast.error('Invalid Academic Year', { description: 'Please enter a valid year between 1990 and ' + (currentYear + 1) });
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
    setFormData(prev => ({
      ...prev,
      subject: '',
      title: '',
      content: '',
      answers: ''
    }));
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
  const handleDeleteConfirm = () => {
    if (deletingQuestionId) {
      deleteQuestion(deletingQuestionId);
      setIsDeleteDialogOpen(false);
      setDeletingQuestionId(null);
      toast.success('Record Purged from Archive');
    }
  };
  const handleRestoreDefaults = () => {
    resetArchive();
    toast.success('Master Archive Restored', {
      description: 'System re-initialized with official high-fidelity dataset.'
    });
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
            <h1 className="text-3xl font-bold flex items-center gap-2 text-foreground">
              <ShieldCheck className="h-8 w-8 text-primary" /> Admin Control Panel
            </h1>
            <p className="text-muted-foreground">Manage global academic archives and marking schemes.</p>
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
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" /> Confirm Full Restoration
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will wipe all custom modifications and recover the official 2015-2024 academic dataset across all levels. This action is irreversible.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleRestoreDefaults} className="bg-amber-600 hover:bg-amber-700">Restore Master Data</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5 border-primary/20">System Status: Operational</Badge>
          </div>
        </div>
        <Tabs defaultValue="directory" className="w-full">
          <TabsList className="grid w-full md:w-[600px] grid-cols-3 mb-8">
            <TabsTrigger value="directory">Archive Directory</TabsTrigger>
            <TabsTrigger value="add">Publish Paper</TabsTrigger>
            <TabsTrigger value="users">Security & Users</TabsTrigger>
          </TabsList>
          <TabsContent value="directory" className="space-y-6 focus:outline-none">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg">Full Archive Listing</CardTitle>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Filter records..."
                    className="pl-9"
                    value={archiveSearch}
                    onChange={(e) => setArchiveSearch(e.target.value)}
                  />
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
                          <TableCell><Badge variant="outline" className="text-[10px] font-bold">{q.level}</Badge></TableCell>
                          <TableCell className="font-medium">{q.year}</TableCell>
                          <TableCell className="text-sm">{q.subject}</TableCell>
                          <TableCell>
                            {q.answers ? (
                              <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                                <CheckCircle2 className="h-3 w-3 mr-1" /> Active
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground border-dashed">Missing</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon" onClick={() => handleEditClick(q)} className="h-8 w-8">
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => { setDeletingQuestionId(q.id); setIsDeleteDialogOpen(true); }} className="h-8 w-8 text-destructive hover:bg-destructive/10">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">No records match your search criteria.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
          <TabsContent value="add" className="focus:outline-none">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5 text-primary" /> Publish New Paper</CardTitle>
                <CardDescription>Records published here are immediately indexed for student consumption.</CardDescription>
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
                    <div className="space-y-2">
                      <Label>Examination Year</Label>
                      <Input
                        type="text"
                        inputMode="numeric"
                        value={formData.year}
                        onChange={(e) => setFormData(p => ({...p, year: e.target.value.replace(/\D/g, '')}))}
                        placeholder="YYYY"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Display Title</Label>
                      <Input placeholder="e.g. 2024 WASSCE Biology P1" value={formData.title} onChange={(e) => setFormData(p => ({...p, title: e.target.value}))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Question Content (Standard Text/Markdown)</Label>
                    <Textarea className="min-h-[200px]" placeholder="Paste examination text here..." value={formData.content} onChange={(e) => setFormData(p => ({...p, content: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2"><Key className="h-4 w-4" /> Official Marking Scheme</Label>
                    <Textarea className="min-h-[150px] font-mono text-sm" placeholder="Q1: A\nQ2: B..." value={formData.answers} onChange={(e) => setFormData(p => ({...p, answers: e.target.value}))} />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg font-bold">Deploy to Global Archive</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users" className="space-y-6 focus:outline-none">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg">Student Directory</CardTitle>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search user accounts..." className="pl-9" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  <div className="space-y-2 p-6 rounded-lg border bg-card/50">
                    <div className="flex items-center gap-2">
                      <Users className="h-6 w-6 text-primary" />
                      <span className="text-2xl font-bold">{MOCK_ADMIN_USERS.length}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Total Enrolled Students</p>
                  </div>
                  <div className="space-y-2 p-6 rounded-lg border bg-card/50">
                    <div className="flex items-center gap-2">
                      <Zap className="h-6 w-6 text-amber-500" />
                      <span className="text-2xl font-bold">{USER_KPI_STATS.activeToday}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Concurrent Sessions</p>
                  </div>
                  <div className="space-y-2 p-6 rounded-lg border bg-card/50">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                      <span className="text-2xl font-bold">{USER_KPI_STATS.newToday}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">New Registrations Today</p>
                  </div>
                </div>
                <div className="border rounded-md overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Academic Email</TableHead>
                        <TableHead>Access Level</TableHead>
                        <TableHead className="text-right">Management</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.length > 0 ? (
                        filteredUsers.slice(0, 8).map((user) => (
                          <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell className="text-muted-foreground">{user.email}</TableCell>
                            <TableCell>
                              <Badge variant={user.status === 'Active' ? "default" : "secondary"}>
                                {user.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm" className="h-8">Audit Access</Button>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="h-32 text-center">
                            <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                              <UserX className="h-8 w-8 opacity-20" />
                              <p>No students found matching your query.</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        {/* Edit Modal */}
        <Dialog open={isEditDialogOpen} onOpenChange={(open) => { setIsEditDialogOpen(open); if (!open) setEditFormData(null); }}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Archive Record</DialogTitle>
              <DialogDescription>Update metadata and examination content for this paper.</DialogDescription>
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
                  <div className="space-y-2">
                    <Label>Year</Label>
                    <Input
                      type="text"
                      inputMode="numeric"
                      value={isNaN(editFormData.year) ? '' : editFormData.year.toString()}
                      onChange={(e) => setEditFormData({...editFormData, year: parseInt(e.target.value.replace(/\D/g, '')) || 0})}
                    />
                  </div>
                </div>
                <div className="space-y-2"><Label>Title</Label><Input value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} /></div>
                <div className="space-y-2"><Label>Examination Content</Label><Textarea className="min-h-[300px]" value={editFormData.content} onChange={(e) => setEditFormData({...editFormData, content: e.target.value})} /></div>
                <div className="space-y-2"><Label>Marking Scheme</Label><Textarea className="min-h-[200px] font-mono text-xs" value={editFormData.answers || ''} onChange={(e) => setEditFormData({...editFormData, answers: e.target.value})} /></div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Discard</Button>
              <Button onClick={handleUpdate}>Synchronize Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        {/* Delete Confirmation */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Permanent Deletion</AlertDialogTitle>
              <AlertDialogDescription>
                Are you absolutely sure? This will remove the examination paper and its marking schemes from the global database.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsDeleteDialogOpen(false)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">Purge Record</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
}