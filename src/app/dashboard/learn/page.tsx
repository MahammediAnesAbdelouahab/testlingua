
'use client';

import Link from 'next/link';
import { Target, BookHeart, Lock, Sparkles, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser, mockDailyPaths, mockMicroLessons } from '@/lib/data';
import { DailyPath } from '@/lib/types';
import { format } from 'date-fns';

// This would typically come from a service/API call
const todayPath: DailyPath | undefined = mockDailyPaths.find(p => p.uid === mockUser.uid && p.date === new Date().toISOString().split('T')[0]);

export default function LearnPage() {

    const today = new Date();
    
    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;
    
    const lessonsForToday = todayPath ? todayPath.microLessonIds.map(id => mockMicroLessons.find(l => l.id === id)).filter(Boolean) : [];
    const totalEstimatedTime = lessonsForToday.reduce((sum, lesson) => sum + (lesson?.estimatedMinutes || 0), 0);

    const renderStatusCard = () => {
        if (isLocked) {
            return (
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Today&apos;s Path is Locked</CardTitle>
                        <CardDescription className="text-destructive-foreground/80">You didn&apos;t pass yesterday&apos;s quiz. Complete your review to unlock today&apos;s lessons.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="destructive">Review Yesterday&apos;s Lessons</Button>
                    </CardContent>
                </Card>
            );
        }

        if (!todayPath) {
             return (
                <Card className="border-dashed">
                    <CardHeader className="text-center">
                        <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                        <CardTitle>No Lessons Today</CardTitle>
                         <CardDescription>
                           Check back tomorrow for your next daily path.
                         </CardDescription>
                    </CardHeader>
                </Card>
             );
        }
        
        if (todayPath.status === 'completed') {
            return (
                 <Card className="border-green-500/50 bg-green-500/10">
                    <CardHeader className="text-center">
                        <Sparkles className="mx-auto h-12 w-12 text-green-600" />
                        <CardTitle>Great job today!</CardTitle>
                         <CardDescription>
                           You&apos;ve completed your daily path. Come back tomorrow for new lessons.
                         </CardDescription>
                    </CardHeader>
                </Card>
            )
        }

        return (
            <Card className="border-primary/50">
                <CardHeader>
                    <CardTitle className="font-headline">Your Daily Path</CardTitle>
                    <CardDescription>
                        {lessonsForToday.length} lessons ready for you • ~{totalEstimatedTime} mins • 2 quiz attempt(s) left
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {lessonsForToday.map((lesson, index) => (
                             <Card key={lesson!.id} className="bg-background/50">
                                <CardHeader>
                                    <CardTitle className="text-base">Lesson {index + 1}</CardTitle>
                                    <CardDescription className="text-xs">{lesson!.type}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                     <Button asChild size="lg" className="w-full">
                        <Link href={`/dashboard/learn/${lessonsForToday[0]?.id}?path=${todayPath.date}`}>Start Daily Path</Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-2">
        <div>
            <h1 className="text-3xl font-bold font-headline">Language Lessons</h1>
            <p className="text-muted-foreground">Your daily path to fluency for {format(today, "EEEE, MMMM d")}.</p>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant="outline">Day {mockUser.currentDayOffset || 0}</Badge>
            <Badge variant="secondary">My Level: {mockUser.cefrLevel || 'N/A'}</Badge>
            <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/learn/placement-test">
                    <Target className="mr-2 h-4 w-4" />
                    Retake Test
                </Link>
            </Button>
        </div>
      </div>
      
      {renderStatusCard()}
      
    </div>
  );
}
