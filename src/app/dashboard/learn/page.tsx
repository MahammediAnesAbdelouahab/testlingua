'use client';

import Link from 'next/link';
import { Target, Lock, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser, mockMicroLessons } from '@/lib/data';
import type { MicroLesson } from '@/lib/types';
import { format } from 'date-fns';

export default function LearnPage() {
    const today = new Date();
    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;
    const currentDayOffset = mockUser.currentDayOffset || 0;
    
    // Filter lessons for the current day based on user's level and the lesson's day offset
    const todaysLessons: MicroLesson[] = mockMicroLessons.filter(lesson => 
        lesson.cefrLevel === mockUser.cefrLevel &&
        lesson.dayOffset === currentDayOffset
    );
    
    const totalEstimatedTime = todaysLessons.reduce((sum, lesson) => sum + lesson.estimatedMinutes, 0);

    const renderStatusCard = () => {
        if (isLocked) {
            return (
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Today's Path is Locked</CardTitle>
                        <CardDescription className="text-destructive-foreground/80">You didn't pass yesterday's quiz. Complete your review to unlock today's lessons. Required score: {mockUser.dailyUnlock?.requiredScore}%</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="destructive">Review Yesterday's Lessons</Button>
                    </CardContent>
                </Card>
            );
        }

        if (todaysLessons.length === 0) {
            return (
                <Card>
                    <CardContent className="py-6 text-center text-muted-foreground">
                        No daily path available for today. Come back tomorrow for new lessons!
                    </CardContent>
                </Card>
            );
        }
        
        return (
            <Card className="border-primary/50">
                <CardHeader>
                    <CardTitle className="font-headline">Your Daily Path</CardTitle>
                    <CardDescription>
                        {todaysLessons.length} micro-lessons ready for you • ~{totalEstimatedTime} mins
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {todaysLessons.map(lesson => (
                             <Card key={lesson.id} className="bg-background/50">
                                <CardHeader>
                                    <CardTitle className="text-base truncate">{lesson.title}</CardTitle>
                                    <CardDescription className="text-xs capitalize">{lesson.type}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                    <Button asChild size="lg" className="w-full">
                        <Link href={`/dashboard/learn/${todaysLessons[0].id}?dayOffset=${currentDayOffset}`}>Start Daily Path</Link>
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
