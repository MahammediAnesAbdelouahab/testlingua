'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Lock, Sparkles, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser, mockDailyPaths, mockMicroLessons } from '@/lib/data';
import type { DailyPath, MicroLesson, LessonChunk } from '@/lib/types';
import { format } from 'date-fns';
import { generateLessonChunks, LessonChunkGenerationOutput } from '@/ai/flows/lesson-chunk-generation';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

// Helper to convert AI-generated chunks into MicroLesson format
const mapChunksToLessons = (generated: LessonChunkGenerationOutput, level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1'): MicroLesson[] => {
  // Simple mapping: each chunk becomes a small lesson
  return generated.chunks.map((chunk, index) => ({
    id: `ai-gen-${new Date().getTime()}-${index}`,
    cefrLevel: level,
    dayOffset: 0,
    type: chunk.type === 'mcq' ? 'application' : 'comprehension',
    title: `AI Lesson Part ${index + 1}`,
    estimatedMinutes: 2,
    chunks: [chunk as LessonChunk],
  }));
};


export default function LearnPage() {
    const today = new Date();
    const { toast } = useToast();

    // In a real app, this logic would be more robust.
    const isLocked = !mockUser.dailyUnlock?.unlocked;

    const [dailyPath, setDailyPath] = useState<DailyPath | null>(null);
    const [lessons, setLessons] = useState<MicroLesson[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      async function generateAndSetLessons() {
        if (isLocked) {
          setIsLoading(false);
          return;
        }
        
        try {
          const level = mockUser.cefrLevel || 'B1';
          const generated = await generateLessonChunks({ topic: 'Common Business English Scenarios', level, chunkCount: 4 });
          
          if (generated.chunks && generated.chunks.length > 0) {
            const aiLessons = mapChunksToLessons(generated, level);
            setLessons(aiLessons);

            const newDailyPath: DailyPath = {
              ...mockDailyPaths[0], // Use mock path as a template
              date: today.toISOString().split('T')[0],
              microLessonIds: aiLessons.map(l => l.id),
              cefrLevel: level,
              status: 'unlocked',
            };
            setDailyPath(newDailyPath);
            // Replace mockMicroLessons with AI generated ones
            mockMicroLessons.splice(0, mockMicroLessons.length, ...aiLessons);

          } else {
             throw new Error('AI failed to generate lessons.');
          }

        } catch (e: any) {
          console.error("Failed to generate lessons:", e);
          setError("Could not generate your daily lessons. Please try again later.");
          toast({
            variant: "destructive",
            title: "Lesson Generation Failed",
            description: e.message || "There was an issue creating your lessons with the AI."
          });
        } finally {
          setIsLoading(false);
        }
      }

      generateAndSetLessons();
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
        
        if (error) {
             return (
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                    <CardHeader>
                        <CardTitle>Error Generating Lessons</CardTitle>
                        <CardDescription className="text-destructive-foreground/80">{error}</CardDescription>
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

        const isPathCompleted = dailyPath?.status === 'completed';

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
        
        if (!dailyPath || lessons.length === 0) {
            return null; // or some other placeholder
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
