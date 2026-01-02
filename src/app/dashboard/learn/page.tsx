
'use client';

import Link from 'next/link';
import { Target, BookOpen, Mic, FileText, Check, Library, SpellCheck } from 'lucide-react';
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
    
    // Filter all lessons for the user's level to create a library view
    const availableLessons: MicroLesson[] = mockMicroLessons.filter(lesson => 
        lesson.cefrLevel === userData.cefrLevel
    ).sort((a, b) => a.dayOffset - b.dayOffset || a.lessonIndex - b.lessonIndex);

    // Cache the path for the lesson player page
    setCachedPath(availableLessons);
    
    const totalEstimatedTime = availableLessons.reduce((sum, lesson) => sum + lesson.estimatedMinutes, 0);

    const renderStatusCard = () => {
        if (availableLessons.length === 0) {
            return (
                <Card>
                    <CardContent className="py-6 text-center text-muted-foreground">
                        No lessons are available for your level ({userData.cefrLevel || 'N/A'}) yet. Please take the placement test.
                    </CardContent>
                </Card>
            );
        }
        
        return (
            <Card className="border-primary/50">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Library /> Lesson Library</CardTitle>
                    <CardDescription>
                        {availableLessons.length} lessons available for your level.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {availableLessons.slice(0, 4).map(lesson => { // Show a preview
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
                    {availableLessons.length > 0 &&
                        <Button asChild size="lg" className="w-full">
                            <Link href={`/dashboard/learn/${availableLessons[0].id}`}>Start First Lesson</Link>
                        </Button>
                    }
                </CardContent>
            </Card>
        );
    }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-2">
        <div>
            <h1 className="text-3xl font-bold font-headline">Language Lessons</h1>
            <p className="text-muted-foreground">Your personal library of lessons to achieve fluency.</p>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant="outline">My Level: {userData.cefrLevel || 'N/A'}</Badge>
            <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/learn/placement-test">
                    <Target className="mr-2 h-4 w-4" />
                    {userData.cefrLevel ? 'Retake Test' : 'Take Test'}
                </Link>
            </Button>
        </div>
      </div>

      <Card>
          <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                  <SpellCheck className="text-blue-500" />
                  AI Grammar Checker
              </CardTitle>
              <CardDescription>Practice your writing and get instant feedback from our AI assistant.</CardDescription>
          </CardHeader>
          <CardContent>
              <Button asChild>
                  <Link href="/dashboard/learn/grammar-checker">Open Grammar Checker</Link>
              </Button>
          </CardContent>
      </Card>
      
      {renderStatusCard()}
      
    </div>
  );
}
