import React, { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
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
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { toast } from 'sonner';
import {
  PlusCircle,
  ShieldCheck,
  RefreshCw,
  Search,
  AlertTriangle,
  Users,
  Zap,
  UserPlus,
  CheckCircle2,
  Pencil,
  Trash2,
  FileText
} from 'lucide-react';
import { Question } from '@/data/mockArchive';
import { MOCK_ADMIN_USERS, USER_KPI_STATS } from '@/data/mockUsers';
type AcademicLevel = 'JHS' | 'SHS' | 'NOVDEC';
export function AdminPage() {
  const userEmail = useAuthStore(s => s.user?.email);
  const questions = useArchiveStore(s => s.questions);
  const addQuestion = useArchiveStore(s => s.addQuestion);
  const updateQuestion = useArchiveStore(s => s.updateQuestion);
  const deleteQuestion = useArchiveStore(s => s.deleteQuestion);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  // Edit State
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  // Delete State
  const [deletingQuestionId, setDeletingQuestionId] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    level: 'SHS' as AcademicLevel,
    subject: '',
    year: new Date().getFullYear(),
    title: '',
    content: ''
  });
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
  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.promise(new Promise(resolve => setTimeout(resolve, 1200)), {
      loading: 'Synchronizing activity database...',
      success: () => {
        setIsRefreshing(false);
        return 'Analytics data updated';
      },
      error: 'Sync failed',
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.title || !formData.content) {
      toast.error('Missing Fields', { description: 'Please fill in all required question details.' });
      return;
    }
    const newQ: Question = {
      id: `admin-${Date.now()}`,
      level: formData.level,
      subject: formData.subject,
      year: Number(formData.year),
      title: formData.title,
      content: formData.content
    };
    addQuestion(newQ);
    toast.success('Question Archived', { description: `${formData.title} added to repository.` });
    setFormData({ level: 'SHS', subject: '', year: new Date().getFullYear(), title: '', content: '' });
  };
  const handleEditClick = (q: Question) => {
    setEditingQuestion(q);
    setIsEditDialogOpen(true);
  };
  const handleUpdate = () => {
    if (editingQuestion) {
      updateQuestion(editingQuestion.id, editingQuestion);
      setIsEditDialogOpen(false);
      toast.success('Question Updated', { description: editingQuestion.title });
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
  const kpiCards = [
    { label: 'Total Students', value: USER_KPI_STATS.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Today', value: USER_KPI_STATS.activeToday, icon: Zap, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'New Today', value: USER_KPI_STATS.newToday, icon: UserPlus, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Completion Rate', value: USER_KPI_STATS.completionRate, icon: CheckCircle2, color: 'text-primary', bg: 'bg-primary/5' },
  ];
  return (
    <AppLayout hideSidebar>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-primary" /> Admin Control Panel
            </h1>
            <p className="text-muted-foreground">Manage global academic archives and student access.</p>
          </div>
          <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5">System Status: Operational</Badge>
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
                <div className="space-y-1">
                  <CardTitle className="text-lg">Full Archive Listing</CardTitle>
                  <CardDescription>{questions.length} total records available in storage.</CardDescription>
                </div>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by title, subject or year..." 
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
                      <TableHead className="min-w-[200px]">Title</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredArchive.map((q) => (
                      <TableRow key={q.id} className="group">
                        <TableCell><Badge variant="outline" className="text-[10px]">{q.level}</Badge></TableCell>
                        <TableCell className="font-medium">{q.year}</TableCell>
                        <TableCell className="text-sm">{q.subject}</TableCell>
                        <TableCell className="font-semibold text-sm">{q.title}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleEditClick(q)} className="h-8 w-8 text-muted-foreground hover:text-primary">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => { setDeletingQuestionId(q.id); setIsDeleteDialogOpen(true); }} className="h-8 w-8 text-muted-foreground hover:text-destructive">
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
            <Card className="max-w-3xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-primary" /> Publish New Paper
                </CardTitle>
                <CardDescription>Records added here will be immediately available to all students.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Academic Level</Label>
                      <Select value={formData.level} onValueChange={(v: AcademicLevel) => setFormData(p => ({...p, level: v}))}>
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
                      <Input placeholder="e.g. Core Mathematics" value={formData.subject} onChange={(e) => setFormData(p => ({...p, subject: e.target.value}))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Year</Label>
                      <Input type="number" value={formData.year} onChange={(e) => setFormData(p => ({...p, year: parseInt(e.target.value)}))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Paper Title</Label>
                      <Input placeholder="e.g. 2024 WASSCE Paper 2" value={formData.title} onChange={(e) => setFormData(p => ({...p, title: e.target.value}))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Question Content (Markdown/Text)</Label>
                    <Textarea 
                      className="min-h-[300px] font-mono text-sm" 
                      placeholder="Paste examination text here..."
                      value={formData.content}
                      onChange={(e) => setFormData(p => ({...p, content: e.target.value}))}
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg">Deploy to Archive</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users" className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {kpiCards.map((kpi) => (
                <Card key={kpi.label} className="border-none shadow-sm">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase">{kpi.label}</p>
                        <p className="text-2xl font-black">{kpi.value}</p>
                      </div>
                      <div className={`p-2 rounded-lg ${kpi.bg}`}><kpi.icon className={`h-5 w-5 ${kpi.color}`} /></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg">Student Engagement</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Filter students..." className="pl-9 h-9" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
                  </div>
                  <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing} className="h-9">
                    <RefreshCw className={isRefreshing ? "h-4 w-4 animate-spin mr-2" : "h-4 w-4 mr-2"} /> Sync
                  </Button>
                </div>
              </CardHeader>
              <div className="border-t">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead className="hidden md:table-cell">Email</TableHead>
                      <TableHead>Solved</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((u) => (
                      <TableRow key={u.id}>
                        <TableCell className="font-semibold">{u.name}</TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{u.email}</TableCell>
                        <TableCell className="font-bold">{u.papersSolved}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={u.status === 'Active' ? 'default' : 'secondary'} className="text-[10px]">{u.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
        {/* Edit Modal */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Archive Record</DialogTitle>
              <DialogDescription>Modify the content or metadata of this examination paper.</DialogDescription>
            </DialogHeader>
            {editingQuestion && (
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input value={editingQuestion.subject} onChange={(e) => setEditingQuestion({...editingQuestion, subject: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Year</Label>
                    <Input type="number" value={editingQuestion.year} onChange={(e) => setEditingQuestion({...editingQuestion, year: parseInt(e.target.value)})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={editingQuestion.title} onChange={(e) => setEditingQuestion({...editingQuestion, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Content Body</Label>
                  <Textarea 
                    className="min-h-[400px] font-mono text-sm" 
                    value={editingQuestion.content} 
                    onChange={(e) => setEditingQuestion({...editingQuestion, content: e.target.value})} 
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleUpdate}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        {/* Delete Confirmation */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action will permanently delete this examination paper from the academic archive. This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => { setIsDeleteDialogOpen(false); setDeletingQuestionId(null); }}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete Record</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <div className="p-4 rounded-lg border-2 border-dashed border-amber-200 bg-amber-50/50 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
          <div className="text-sm text-amber-800">
            <p className="font-bold">Persistent Storage Active</p>
            <p>Archive modifications are saved to local browser storage and will persist across sessions.</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}