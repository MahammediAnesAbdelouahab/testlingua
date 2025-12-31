'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Lock, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser } from '@/lib/data';
import type { DailyPath, MicroLesson } from '@/lib/types';
import { format } from 'date-fns';
import { generateLessonChunks } from '@/ai/flows/lesson-chunk-generation';
import { useToast } from '@/hooks/use-toast';

export default function LearnPage() {
    const { toast } = useToast();
    const today = new Date();
    
    // State to hold the AI-generated path
    const [dailyPath, setDailyPath] = useState<DailyPath | null>(null);
    const [lessons, setLessons] = useState<MicroLesson[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;

    useEffect(() => {
        const fetchOrGeneratePath = async () => {
            if (isLocked) {
                setIsLoading(false);
                return;
            }

            try {
                // For this example, we generate a new path every time.
                // In a real app, you would check if a path for today already exists in your database.
                const generated = await generateLessonChunks({
                    topic: 'Business English Idioms',
                    level: mockUser.cefrLevel || 'B1',
                    chunkCount: 4,
                });
                
                if (!generated.chunks || generated.chunks.length === 0) {
                    throw new Error("AI failed to generate lessons.");
                }

                // Convert AI chunks into MicroLesson format
                const newLessons: MicroLesson[] = generated.chunks.map((chunk, index) => ({
                    id: `ai-gen-${today.getTime()}-${index}`,
                    cefrLevel: mockUser.cefrLevel || 'B1',
                    dayOffset: mockUser.currentDayOffset || 0,
                    type: index % 2 === 0 ? 'vocabulary' : 'application',
                    title: `AI Lesson: ${chunk.content?.substring(0, 20)}...` || `AI Lesson ${index + 1}`,
                    estimatedMinutes: 3,
                    chunks: [chunk]
                }));
                
                const newPath: DailyPath = {
                    uid: mockUser.uid,
                    date: today.toISOString().split('T')[0],
                    cefrLevel: mockUser.cefrLevel || 'B1',
                    dayOffset: mockUser.currentDayOffset || 0,
                    microLessonIds: newLessons.map(l => l.id),
                    status: 'unlocked',
                    currentLessonIndex: 0,
                    createdAt: new Date(),
                };
                
                setLessons(newLessons);
                setDailyPath(newPath);

            } catch (e) {
                console.error("Failed to generate lesson path:", e);
                setError("Could not generate your daily lesson path. Please try again later.");
                toast({
                    variant: 'destructive',
                    title: 'Lesson Generation Failed',
                    description: 'There was an error creating your lessons for today.'
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrGeneratePath();
    }, [isLocked, mockUser.cefrLevel, mockUser.currentDayOffset, toast]);

    const renderStatusCard = () => {
        if (isLoading) {
             return (
                <Card>
                    <CardHeader className="text-center">
                        <Loader2 className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
                        <CardTitle>Generating Your Daily Path...</CardTitle>
                         <CardDescription>
                           Our AI is creating personalized lessons just for you.
                         </CardDescription>
                    </CardHeader>
                </Card>
             );
        }

        if (error) {
             return (
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                    <CardHeader className="text-center">
                        <AlertCircle className="mx-auto h-12 w-12" />
                        <CardTitle>{error}</CardTitle>
                         <CardDescription className="text-destructive-foreground/80">
                           We couldn't create your lessons. Please refresh the page or check back soon.
                         </CardDescription>
                    </CardHeader>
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

        if (!dailyPath || lessons.length === 0) {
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
        
        // This is a placeholder, in a real app you'd check a user's progress.
        const isPathCompleted = false; 

        if (isPathCompleted) {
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
                        {lessons.map((lesson, index) => (
                             <Card key={lesson!.id} className="bg-background/50">
                                <CardHeader>
                                    <CardTitle className="text-base">Lesson {index + 1}</CardTitle>
                                    <CardDescription className="text-xs capitalize">{lesson.chunks[0].type}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                     <Button asChild size="lg" className="w-full">
                        <Link href={`/dashboard/learn/${lessons[0]?.id}?path=${dailyPath.date}`}>Start Daily Path</Link>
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
