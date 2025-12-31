
'use client';

import Link from 'next/link';
import { Target, BookHeart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUser } from '@/lib/data';

export default function LearnPage() {
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold font-headline">Language Lessons</h1>
            <p className="text-muted-foreground">Your daily path to fluency.</p>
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
      
      <Card className="border-primary/50">
        <CardHeader>
            <CardTitle className="font-headline">Your Daily Path</CardTitle>
            <CardDescription>
                A new set of micro-lessons tailored to your level, available every day.
            </CardDescription>
        </CardHeader>
        <CardContent className="text-center py-12">
            <BookHeart className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Daily Path Feature Coming Soon!</h3>
            <p className="text-muted-foreground mt-2">
                Check back soon for personalized daily lessons, interactive exercises, and progress tracking.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
