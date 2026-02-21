import React, { useMemo, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Trophy, Search, Zap, Star, Medal } from 'lucide-react';
import { LEADERBOARD_DATA } from '@/data/mockLeaderboard';
export function LeaderboardPage() {
  const [search, setSearch] = useState('');
  const filteredData = useMemo(() => {
    return LEADERBOARD_DATA.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);
  const podium = useMemo(() => LEADERBOARD_DATA.slice(0, 3), []);
  const rest = filteredData.filter(s => s.rank > 3);
  return (
    <AppLayout hideSidebar>
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/10 border-yellow-500/20 px-4 py-1">
            National Academic Rankings
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Archive Hall of Fame</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Honoring the students who have mastered the most exam papers this season.
          </p>
        </div>
        {/* Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto px-4">
          {/* 2nd Place */}
          <Card className="order-2 md:order-1 h-fit bg-muted/20 border-slate-300">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="relative inline-block">
                <Avatar className="h-24 w-24 border-4 border-slate-300 shadow-xl mx-auto">
                  <AvatarImage src={podium[1].avatar} />
                  <AvatarFallback>{podium[1].name[0]}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-slate-300 text-slate-800 rounded-full h-8 w-8 flex items-center justify-center font-bold border-2 border-background">2</div>
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{podium[1].name}</h3>
                <p className="text-sm text-muted-foreground font-medium">{podium[1].papersSolved} Papers Solved</p>
              </div>
            </CardContent>
          </Card>
          {/* 1st Place */}
          <Card className="order-1 md:order-2 h-fit bg-yellow-50/50 border-yellow-500 scale-110 shadow-2xl relative z-10">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-500 text-white p-2 rounded-full">
              <Trophy className="h-6 w-6" />
            </div>
            <CardContent className="pt-10 text-center space-y-4">
              <div className="relative inline-block">
                <Avatar className="h-32 w-32 border-4 border-yellow-500 shadow-xl mx-auto">
                  <AvatarImage src={podium[0].avatar} />
                  <AvatarFallback>{podium[0].name[0]}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold border-2 border-background text-lg">1</div>
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold">{podium[0].name}</h3>
                <p className="text-md text-yellow-700 font-bold uppercase tracking-widest">{podium[0].papersSolved} Papers Solved</p>
                <Badge className="bg-yellow-500">{podium[0].avgScore}% Accuracy</Badge>
              </div>
            </CardContent>
          </Card>
          {/* 3rd Place */}
          <Card className="order-3 md:order-3 h-fit bg-muted/20 border-orange-300">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="relative inline-block">
                <Avatar className="h-24 w-24 border-4 border-orange-300 shadow-xl mx-auto">
                  <AvatarImage src={podium[2].avatar} />
                  <AvatarFallback>{podium[2].name[0]}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-orange-300 text-orange-800 rounded-full h-8 w-8 flex items-center justify-center font-bold border-2 border-background">3</div>
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{podium[2].name}</h3>
                <p className="text-sm text-muted-foreground font-medium">{podium[2].papersSolved} Papers Solved</p>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Filters and List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Standard Rankings</h2>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search students..." 
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Rank</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Papers Solved</TableHead>
                  <TableHead>Average Score</TableHead>
                  <TableHead className="text-right">Activity Streak</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rest.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-bold text-muted-foreground text-lg">#{student.rank}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback>{student.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="font-semibold">{student.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{student.papersSolved}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="bg-primary h-full" style={{ width: `${student.avgScore}%` }} />
                        </div>
                        <span className="text-xs font-bold">{student.avgScore}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                        <Zap className="h-3 w-3 mr-1" /> {student.streak} days
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}