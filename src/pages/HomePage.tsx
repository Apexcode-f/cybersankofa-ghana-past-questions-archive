import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BookOpen, ChevronRight, Clock, Users, FileText, Trophy, Zap, Library } from 'lucide-react';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import { LEADERBOARD_DATA } from '@/data/mockLeaderboard';
import { USSD_SERVICES, EXTERNAL_PORTALS } from '@/data/ussdData';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
export function HomePage() {
  const navigate = useNavigate();
  const latestReleases = useMemo(() => {
    const papers = PAST_QUESTIONS.filter(q => q.year === 2024).slice(0, 9);
    return papers.length > 0 ? papers : PAST_QUESTIONS.slice(0, 9);
  }, []);
  const topStudents = useMemo(() => {
    return LEADERBOARD_DATA.slice(0, 5);
  }, []);
  const getPaperTypeTag = (title: string) => {
    if (title.includes('P1') || title.includes('Paper 1')) return 'P1';
    if (title.includes('P2') || title.includes('Paper 2')) return 'P2';
    return null;
  };
  return (
    <AppLayout hideSidebar>
      <section className="text-center py-16 md:py-24 space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Badge variant="secondary" className="px-3 py-1 text-sm font-bold border-primary/30 bg-primary/10 text-primary animate-pulse">
          Official 2024 BECE & WASSCE Archives Integrated
        </Badge>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-5xl mx-auto">
          Academic Excellence Starts with <span className="text-primary">CyberSankofa</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          The ultimate digital repository for Ghanaian JHS, SHS, and Private Candidate past questions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="px-8 text-lg" asChild><Link to="/browse/JHS">JHS Library</Link></Button>
          <Button size="lg" variant="secondary" className="px-8 text-lg" asChild><Link to="/browse/SHS">SHS Library</Link></Button>
          <Button size="lg" variant="outline" className="px-8 text-lg border-2 hover:bg-muted" asChild><Link to="/browse/NOVDEC">Private Portal</Link></Button>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="hover:shadow-xl transition-all hover:-translate-y-1.5 border-primary/5">
            <CardHeader>
              <BookOpen className="h-10 w-10 text-primary mb-2" />
              <CardTitle>JHS Portal</CardTitle>
              <CardDescription>BECE preparatory archives (2015-2024).</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="ghost" className="w-full group" asChild>
                <Link to="/browse/JHS">Enter JHS <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="hover:shadow-xl transition-all hover:-translate-y-1.5 border-primary/20">
            <CardHeader>
              <Library className="h-10 w-10 text-primary mb-2" />
              <CardTitle>SHS Portal</CardTitle>
              <CardDescription>WASSCE standard repository (2015-2024).</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="ghost" className="w-full group" asChild>
                <Link to="/browse/SHS">Enter SHS <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="hover:shadow-xl transition-all hover:-translate-y-1.5 border-primary/5">
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Private Portal</CardTitle>
              <CardDescription>NOV/DEC candidate specialist portal.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="ghost" className="w-full group" asChild>
                <Link to="/browse/NOVDEC">Enter Private <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
        <section className="mb-16">
          <div className="flex justify-between items-end mb-8">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <Trophy className="h-8 w-8 text-yellow-500" /> Top Achievers
              </h2>
              <p className="text-muted-foreground">National student rankings based on papers solved.</p>
            </div>
            <Button variant="outline" asChild><Link to="/leaderboard">View Rankings</Link></Button>
          </div>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Rank</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead className="hidden md:table-cell">Papers Solved</TableHead>
                  <TableHead className="hidden md:table-cell">Avg Score</TableHead>
                  <TableHead className="text-right">Streak</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topStudents.map((student) => (
                  <TableRow key={student.id} className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => navigate('/leaderboard')}>
                    <TableCell className="font-bold text-lg">#{student.rank}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback>{student.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{student.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{student.papersSolved}</TableCell>
                    <TableCell className="hidden md:table-cell">{student.avgScore}%</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100 flex items-center gap-1 ml-auto w-fit">
                        <Zap className="h-3 w-3 fill-current" /> {student.streak}d
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </section>
        <section className="bg-muted/30 rounded-2xl p-8 border mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Clock className="h-8 w-8 text-primary" /> 2024 High-Fidelity Releases
            </h2>
          </div>
          {latestReleases.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {latestReleases.map((q) => {
                const pType = getPaperTypeTag(q.title);
                return (
                  <div
                    key={q.id}
                    className="flex items-center gap-4 p-4 bg-background rounded-xl border hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
                    onClick={() => navigate(`/question/${q.id}`)}
                  >
                    <div className="p-2 bg-muted rounded-md group-hover:bg-primary/10 transition-colors">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm truncate">{q.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {pType && (
                          <Badge variant="secondary" className="text-[8px] h-3 px-1 font-bold">
                            {pType}
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-[8px] h-3 px-1 uppercase">{q.level}</Badge>
                        <span className="text-[10px] text-muted-foreground">{q.year}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              No recent releases available. Check back soon.
            </div>
          )}
        </section>
        <section id="mobile-services" className="py-12 md:py-16 border-t scroll-mt-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                <Zap className="h-8 w-8 text-primary fill-primary/20" /> Mobile Exam Services
              </h2>
              <p className="text-muted-foreground max-w-2xl">
                Quickly check your BECE/WASSCE results or purchase exam vouchers using official USSD codes and trusted partner portals.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {USSD_SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-all border-muted overflow-hidden">
                  <div className={cn("h-1.5 w-full", service.color.split(' ')[0])} />
                  <CardHeader>
                    <div className={cn("w-fit px-3 py-1 rounded-full text-[10px] font-black uppercase mb-3 border", service.color)}>
                      {service.carrier} Network
                    </div>
                    <CardTitle className="text-xl">{service.serviceName}</CardTitle>
                    <CardDescription className="min-h-[40px]">{service.description}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <div className="w-full bg-muted/50 rounded-lg p-3 flex items-center justify-between border border-dashed">
                      <span className="text-xs font-bold text-muted-foreground uppercase">USSD Code</span>
                      <code className="text-lg font-black tracking-widest text-primary font-mono">{service.code}</code>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="bg-primary/5 rounded-2xl p-6 md:p-10 border border-primary/10">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">External Education Portals</h3>
            <div className="flex flex-wrap gap-4">
              {EXTERNAL_PORTALS.map((portal) => (
                <Button 
                  key={portal.id} 
                  variant="outline" 
                  className="bg-background hover:bg-primary hover:text-primary-foreground group hover:-translate-y-1 transition-all" 
                  asChild
                >
                  <a href={portal.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    {portal.name} <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}