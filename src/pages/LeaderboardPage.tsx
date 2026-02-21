import React, { useMemo, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Trophy, Search, Zap, UserX, Sparkles } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { LEADERBOARD_DATA } from '@/data/mockLeaderboard';
import { motion, AnimatePresence } from 'framer-motion';
export function LeaderboardPage() {
  const [search, setSearch] = useState('');
  const filteredData = useMemo(() => {
    return LEADERBOARD_DATA.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);
  const podium = useMemo(() => LEADERBOARD_DATA.slice(0, 3), []);
  const rest = useMemo(() => filteredData.filter(s => s.rank > 3), [filteredData]);
  const hasData = LEADERBOARD_DATA.length > 0;
  return (
    <AppLayout hideSidebar>
      <SEO
        title="National Academic Rankings | Hall of Fame"
        description="Celebrate the top performing students in Ghana. See who is leading the national rankings for exam preparation and archive mastery."
      />
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <Badge className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/10 border-yellow-500/20 px-4 py-1">
            National Academic Rankings
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter">Archive Hall of Fame</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Honoring the students who have mastered the most exam papers this season.
          </p>
        </div>
        {hasData && podium.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto px-4">
            {/* 2nd Place */}
            {podium[1] && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="order-2 md:order-1">
                <Card className="h-fit bg-muted/20 border-slate-300">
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
                      <p className="text-sm text-muted-foreground font-medium">{podium[1].papersSolved} Papers</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            {/* 1st Place */}
            {podium[0] && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 100 }} className="order-1 md:order-2">
                <Card className="h-fit bg-yellow-50/50 border-yellow-500 md:scale-110 shadow-2xl relative z-10">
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
              </motion.div>
            )}
            {/* 3rd Place */}
            {podium[2] && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="order-3 md:order-3">
                <Card className="h-fit bg-muted/20 border-orange-300">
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
                      <p className="text-sm text-muted-foreground font-medium">{podium[2].papersSolved} Papers</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        )}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">Standard Rankings</h2>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                disabled={!hasData}
              />
            </div>
          </div>
          <Card className="overflow-hidden">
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
                <AnimatePresence mode="popLayout">
                  {!hasData ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-64 text-center">
                        <div className="flex flex-col items-center gap-4 text-muted-foreground max-w-sm mx-auto">
                          <div className="p-4 bg-muted rounded-full">
                            <Sparkles className="h-8 w-8 text-primary" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-lg font-bold text-foreground">The Hall of Fame is Waiting</h3>
                            <p className="text-sm">Be the first student to claim a spot in the national rankings! Start solving papers in the archive to begin your climb.</p>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : rest.length > 0 ? (
                    rest.map((student, i) => (
                      <motion.tr
                        layout
                        key={student.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: i * 0.05 }}
                        className="group hover:bg-muted/50 transition-colors border-b"
                      >
                        <TableCell className="font-bold text-muted-foreground text-lg italic">#{student.rank}</TableCell>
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
                            <Zap className="h-3 w-3 mr-1" /> {student.streak}d
                          </Badge>
                        </TableCell>
                      </motion.tr>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="h-40 text-center">
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <UserX className="h-8 w-8 opacity-20" />
                          <p>No students found matching "{search}"</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </AnimatePresence>
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}