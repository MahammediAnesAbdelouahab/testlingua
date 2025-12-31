'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Lock, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser } from '@/lib/data';
import type { MicroLesson } from '@/lib/types';
import { format } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { generateLessonChunks } from '@/ai/flows/lesson-chunk-generation';
import { useToast } from '@/hooks/use-toast';

// Create a mock DailyPath object for the AI-generated lessons
const createAiDailyPath = (lessons: MicroLesson[]) => {
    if (lessons.length === 0) return null;
    return {
        uid: mockUser.uid,
        date: new Date().toISOString().split('T')[0],
        cefrLevel: mockUser.cefrLevel || 'B1',
        dayOffset: mockUser.currentDayOffset || 0,
        microLessonIds: lessons.map(l => l.id),
        status: 'unlocked',
        currentLessonIndex: 0,
        createdAt: new Date(),
    }
};

export default function LearnPage() {
    const today = new Date();
    const { toast } = useToast();

    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;

    const [lessons, setLessons] = useState<MicroLesson[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!isLocked) {
            const fetchLessons = async () => {
                try {
                    const result = await generateLessonChunks({
                        topic: "Everyday Business Conversations",
                        level: mockUser.cefrLevel || 'B1',
                        chunkCount: 4,
                    });
                    
                    const aiLessons: MicroLesson[] = result.chunks.map((chunk, index) => ({
                        id: `ai-${new Date().getTime()}-${index}`,
                        cefrLevel: mockUser.cefrLevel || 'B1',
                        dayOffset: mockUser.currentDayOffset || 0,
                        type: 'application', // Or derive from chunk
                        title: `AI Lesson ${index + 1}: ${chunk.type}`,
                        estimatedMinutes: 4,
                        chunks: [chunk]
                    }));
                    
                    setLessons(aiLessons);
                } catch (error) {
                    console.error("Failed to generate lesson chunks:", error);
                    toast({
                        variant: 'destructive',
                        title: 'Error Generating Lessons',
                        description: 'Could not fetch AI-generated lessons. Please try again later.'
                    });
                } finally {
                    setIsLoading(false);
                }
            };
            fetchLessons();
        } else {
            setIsLoading(false);
        }
    }, [isLocked, toast]);


    const renderStatusCard = () => {
        if (isLoading) {
            return (
                <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-24 w-full" />
                        </div>
                        <Skeleton className="h-12 w-full" />
                    </CardContent>
                </Card>
            );
        }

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

        const dailyPath = createAiDailyPath(lessons);

        if (!dailyPath || lessons.length === 0) {
            return (
                <Card>
                    <CardContent className="py-6 text-center text-muted-foreground">
                        No AI-generated daily path available. Please check your connection or try again.
                    </CardContent>
                </Card>
            );
        }

        const totalEstimatedTime = lessons.reduce((sum, lesson) => sum + (lesson?.estimatedMinutes || 0), 0);

        return (
            <Card className="border-primary/50">
                <CardHeader>
                    <CardTitle className="font-headline">Your AI-Generated Daily Path</CardTitle>
                    <CardDescription>
                        {lessons.length} lessons ready for you • ~{totalEstimatedTime} mins • 2 quiz attempt(s) left
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {lessons.map((lesson) => (
                             <Card key={lesson!.id} className="bg-background/50">
                                <CardHeader>
                                    <CardTitle className="text-base">{lesson!.title}</CardTitle>
                                    <CardDescription className="text-xs capitalize">{lesson!.type}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                     <Button asChild size="lg" className="w-full">
                        <Link href={`/dashboard/learn/${lessons[0]?.id}?path=${dailyPath!.date}`}>Start Daily Path</Link>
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
