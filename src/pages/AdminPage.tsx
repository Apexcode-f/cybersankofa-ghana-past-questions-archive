import React, { useState, useMemo } from 'react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from 'sonner';
import { 
  Database, 
  PlusCircle, 
  FileCheck, 
  AlertTriangle, 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  UserPlus, 
  RefreshCw, 
  Search,
  Filter
} from 'lucide-react';
import { PAST_QUESTIONS, Question } from '@/data/mockArchive';
import { MOCK_ADMIN_USERS, USER_KPI_STATS } from '@/data/mockUsers';
export function AdminPage() {
  const user = useAuthStore(s => s.user);
  const userEmail = user?.email;
  const [newQuestions, setNewQuestions] = useState<Question[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  // Local form state
  const [formData, setFormData] = useState({
    level: 'SHS' as const,
    subject: '',
    year: new Date().getFullYear(),
    title: '',
    content: '',
    difficulty: 'Medium' as const
  });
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
      loading: 'Synchronizing user activity database...',
      success: () => {
        setIsRefreshing(false);
        return 'Analytics data updated successfully';
      },
      error: 'Failed to refresh data',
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
      level: formData.level as any,
      subject: formData.subject,
      year: Number(formData.year),
      title: formData.title,
      content: formData.content,
      difficulty: formData.difficulty as any
    };
    setNewQuestions([newQ, ...newQuestions]);
    toast.success('Question Archived', { description: `${formData.title} has been added to the local repository.` });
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
            <p className="text-muted-foreground">Internal tool for academic archive and student management.</p>
          </div>
          <div className="flex gap-4">
            <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5">
              System Status: Operational
            </Badge>
          </div>
        </div>
        <Tabs defaultValue="archive" className="w-full">
          <TabsList className="grid w-full md:w-[400px] grid-cols-2 mb-8">
            <TabsTrigger value="archive">Archive Management</TabsTrigger>
            <TabsTrigger value="users">Users Overview</TabsTrigger>
          </TabsList>
          <TabsContent value="archive" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Submission Form */}
              <Card className="lg:col-span-1 h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <PlusCircle className="h-5 w-5 text-primary" /> Contribute Paper
                  </CardTitle>
                  <CardDescription>Add new past question data to the library.</CardDescription>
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
              {/* Recently Added Table */}
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-green-50/30 border-green-200">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center gap-2 font-medium">
                        <FileCheck className="h-4 w-4 text-green-600" /> Total Records
                      </CardDescription>
                      <CardTitle className="text-2xl text-green-700">{PAST_QUESTIONS.length + newQuestions.length}</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card className="bg-blue-50/30 border-blue-200">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center gap-2 font-medium">
                        <Database className="h-4 w-4 text-blue-600" /> Current Session
                      </CardDescription>
                      <CardTitle className="text-2xl text-blue-700">+{newQuestions.length} New</CardTitle>
                    </CardHeader>
                  </Card>
                </div>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Recent Session Additions</CardTitle>
                      <CardDescription>Papers added during this administrative session.</CardDescription>
                    </div>
                  </CardHeader>
                  <div className="border-t">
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
                              <TableCell><Badge variant="outline" className="text-[10px]">{q.level}</Badge></TableCell>
                              <TableCell className="text-sm">{q.subject}</TableCell>
                              <TableCell className="text-right">
                                <Badge className="bg-green-500 text-[10px]">Live</Badge>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center py-10 text-muted-foreground italic">
                              No new additions in this session.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
                <div className="p-4 rounded-lg border-2 border-dashed border-amber-200 bg-amber-50/50 flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <p className="font-bold">Deployment Notice</p>
                    <p>New papers are pushed to the local cache immediately. Permanent storage via R2 buckets requires Phase 10 integration.</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="users" className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-500" /> Total Users
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">{USER_KPI_STATS.totalUsers.toLocaleString()}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" /> Active Today
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">{USER_KPI_STATS.activeToday}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4 text-primary" /> New Signups
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">+{USER_KPI_STATS.newToday}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-500" /> Prep Index
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">{USER_KPI_STATS.completionRate}</CardTitle>
                </CardHeader>
              </Card>
            </div>
            {/* Users Table */}
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-lg">Student Engagement Analytics</CardTitle>
                  <CardDescription>Overview of top performing students and their archive activity.</CardDescription>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Filter by name or email..." 
                      className="pl-9 h-9" 
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-9 gap-2 whitespace-nowrap"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                  >
                    <RefreshCw className={isRefreshing ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
                    Refresh
                  </Button>
                </div>
              </CardHeader>
              <div className="border-t">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead className="hidden md:table-cell">Email Address</TableHead>
                      <TableHead>Papers Solved</TableHead>
                      <TableHead className="hidden lg:table-cell">Joined Date</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((u) => (
                        <TableRow key={u.id} className="group hover:bg-muted/50 transition-colors">
                          <TableCell className="font-semibold">{u.name}</TableCell>
                          <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{u.email}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="font-bold">{u.papersSolved}</span>
                              <div className="hidden sm:block w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                                <div 
                                  className="bg-primary h-full" 
                                  style={{ width: `${Math.min(100, (u.papersSolved / 160) * 100)}%` }} 
                                />
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell text-sm">{u.joinedDate}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant={u.status === 'Active' ? 'default' : 'secondary'} className="text-[10px] px-1.5 uppercase font-bold">
                              {u.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-20 text-muted-foreground">
                          No students found matching "{userSearch}"
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}