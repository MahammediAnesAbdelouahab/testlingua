'use client';

import Link from 'next/link';
import { Target, Lock, CheckCircle, BookOpen, Mic, FileText, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockMicroLessons } from '@/lib/data';
import type { MicroLesson } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useUser } from '@/context/user-context';
import { setCachedPath } from '@/lib/lesson-cache';

const lessonTypeIcons = {
  vocabulary: BookOpen,
  grammar: BookOpen,
  pronunciation: Mic,
  comprehension: FileText,
  application: Check,
};

export default function LearnPage() {
    const { userData } = useUser();
    const today = new Date();

    if (!userData) {
        return <div>Loading...</div>; // Or a skeleton loader
    }
    
    // In a real app, this logic would be more robust and check Firestore.
    // For MVP, we base the lock status on mock data.
    const isLocked = !userData.dailyUnlock?.unlocked; 
    const currentDayOffset = userData.currentDayOffset || 0;
    
    // Filter lessons for the current day based on user's level and the lesson's day offset
    const todaysLessons: MicroLesson[] = mockMicroLessons.filter(lesson => 
        lesson.cefrLevel === userData.cefrLevel &&
        lesson.dayOffset === currentDayOffset
    ).sort((a, b) => a.lessonIndex - b.lessonIndex);

    // Cache the path for the lesson player page
    setCachedPath(todaysLessons);
    
    const totalEstimatedTime = todaysLessons.reduce((sum, lesson) => sum + lesson.estimatedMinutes, 0);

    const renderStatusCard = () => {
        if (isLocked) {
            return (
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Today's Path is Locked</CardTitle>
                        <CardDescription className="text-destructive-foreground/80">You didn't pass yesterday's quiz. Complete your review to unlock today's lessons. Required score: {userData.dailyUnlock?.requiredScore}%</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="destructive" disabled>Review Yesterday's Lessons (Coming Soon)</Button>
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
                        {todaysLessons.length} lessons ready • ~{totalEstimatedTime} mins • Day {currentDayOffset + 1}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {todaysLessons.map(lesson => {
                             const Icon = lessonTypeIcons[lesson.type] || BookOpen;
                             return (
                             <Card key={lesson.id} className="bg-background/50 flex flex-col">
                                <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                                     <div className="p-2 bg-primary/10 rounded-lg">
                                        <Icon className="h-5 w-5 text-primary" />
                                     </div>
                                     <CardTitle className="text-base font-medium capitalize">{lesson.type}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                     <p className="text-sm text-muted-foreground">{lesson.title}</p>
                                </CardContent>
                            </Card>
                        )})}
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
            <Badge variant="secondary">Day {currentDayOffset + 1}</Badge>
            <Badge variant="outline">My Level: {userData.cefrLevel || 'N/A'}</Badge>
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
