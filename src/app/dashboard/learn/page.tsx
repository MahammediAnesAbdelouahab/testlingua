'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Lock, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser, mockDailyPaths, mockMicroLessons } from '@/lib/data';
import type { DailyPath, MicroLesson } from '@/lib/types';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

export default function LearnPage() {
    const { toast } = useToast();
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    const [dailyPath, setDailyPath] = useState<DailyPath | null>(null);
    const [lessons, setLessons] = useState<MicroLesson[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;

    useEffect(() => {
        const loadMockPath = () => {
            if (isLocked) {
                setIsLoading(false);
                return;
            }

            try {
                // Find today's path from mock data
                const path = mockDailyPaths.find(p => p.date === todayStr);

                if (path) {
                    const pathLessons = path.microLessonIds
                        .map(id => mockMicroLessons.find(l => l.id === id))
                        .filter((l): l is MicroLesson => !!l);
                    
                    if (pathLessons.length > 0) {
                        setDailyPath(path);
                        setLessons(pathLessons);
                    } else {
                        throw new Error("Lessons for today's path not found in mock data.");
                    }
                } else {
                     // For demonstration, if no path exists for today, we just show an empty state.
                     // In a real app you might generate one.
                }
            } catch (e: any) {
                console.error("Failed to load mock lesson path:", e);
                setError("Could not load your daily lesson path. Please try again later.");
                toast({
                    variant: 'destructive',
                    title: 'Lesson Loading Failed',
                    description: 'There was an error loading your lessons for today.'
                });
            } finally {
                setIsLoading(false);
            }
        };

        loadMockPath();
    }, [isLocked, todayStr, toast]);

    const renderStatusCard = () => {
        if (isLoading) {
             return (
                <Card>
                    <CardHeader className="text-center">
                        <Loader2 className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
                        <CardTitle>Loading Your Daily Path...</CardTitle>
                         <CardDescription>
                           Getting lessons ready for you.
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
                           We couldn't load your lessons. Please refresh the page or check back soon.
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
                    <CardTitle className="font-headline">Your Daily Path</CardTitle>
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
                                    <CardDescription className="text-xs capitalize">{lesson.type}</CardDescription>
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
