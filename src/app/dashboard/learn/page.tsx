'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Lock, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser } from '@/lib/data';
import type { MicroLesson, LessonChunkGenerationOutput } from '@/lib/types';
import { format } from 'date-fns';
import { generateLessonChunks } from '@/ai/flows/lesson-chunk-generation';
import { useToast } from '@/hooks/use-toast';

// Store generated lessons to avoid re-generating on re-renders
let generatedLessonsCache: MicroLesson[] | null = null;

export default function LearnPage() {
    const today = new Date();
    const { toast } = useToast();
    const [lessons, setLessons] = useState<MicroLesson[] | null>(generatedLessonsCache);
    const [isLoading, setIsLoading] = useState(false);

    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;

    useEffect(() => {
        async function getLessons() {
            if (generatedLessonsCache) {
                setLessons(generatedLessonsCache);
                return;
            }
            setIsLoading(true);
            try {
                const response = await generateLessonChunks({
                    topic: 'Common Business English Idioms',
                    level: mockUser.cefrLevel || 'B1',
                    chunkCount: 4,
                });

                if (response.chunks) {
                    const newLessons: MicroLesson[] = response.chunks.map((chunk, index) => ({
                        id: `ai_${new Date().getTime()}_${index}`,
                        cefrLevel: mockUser.cefrLevel || 'B1',
                        dayOffset: mockUser.currentDayOffset || 0,
                        type: chunk.type === 'mcq' ? 'application' : 'vocabulary',
                        title: chunk.type === 'mcq' ? `Quiz: ${chunk.content?.substring(0, 20)}...` : `Intro: ${chunk.content?.substring(0, 20)}...`,
                        estimatedMinutes: 3,
                        chunks: [chunk],
                    }));
                    generatedLessonsCache = newLessons;
                    setLessons(newLessons);
                }
            } catch (error) {
                console.error("Failed to generate lesson chunks:", error);
                toast({
                    variant: "destructive",
                    title: "Could not generate lessons",
                    description: "There was an error creating the daily path. Please try again later.",
                });
            } finally {
                setIsLoading(false);
            }
        }
        if(!isLocked) {
            getLessons();
        }
    }, [isLocked, toast]);


    const renderStatusCard = () => {
        if (isLocked) {
            return (
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Today's Path is Locked</CardTitle>
                        <CardDescription className="text-destructive-foreground/80">You didn't pass yesterday's quiz. Complete your review to unlock today's lessons.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="destructive">Review Yesterday's Lessons</Button>
                    </CardContent>
                </Card>
            );
        }

        if (isLoading) {
             return (
                <Card>
                    <CardContent className="py-6 text-center text-muted-foreground flex items-center justify-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Generating your personalized daily path...
                    </CardContent>
                </Card>
            );
        }

        if (!lessons || lessons.length === 0) {
            return (
                <Card>
                    <CardContent className="py-6 text-center text-muted-foreground">
                        No daily path available. Come back tomorrow for new lessons!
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
                        {lessons.length} unique micro-lessons ready for you • ~{totalEstimatedTime} mins
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {lessons.map((lesson) => (
                             <Card key={lesson!.id} className="bg-background/50">
                                <CardHeader>
                                    <CardTitle className="text-base truncate">{lesson!.title}</CardTitle>
                                    <CardDescription className="text-xs capitalize">{lesson!.type}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                     <Button asChild size="lg" className="w-full">
                        <Link href={`/dashboard/learn/${lessons[0]?.id}?path=${new Date().toISOString().split('T')[0]}`}>Start Daily Path</Link>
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
