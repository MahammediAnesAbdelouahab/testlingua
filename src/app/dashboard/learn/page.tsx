
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, BookCopy, Filter, Target, CheckCircle, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockLessons, mockUser } from '@/lib/data';

const tracks = ['general', 'business', 'medical', 'engineering', 'media'] as const;
const levels = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

type Track = (typeof tracks)[number];
type Level = (typeof levels)[number];

export default function LearnPage() {
  const [selectedTracks, setSelectedTracks] = useState<Set<Track>>(new Set(tracks));
  const [selectedLevels, setSelectedLevels] = useState<Set<Level>>(new Set(levels));

  const toggleTrack = (track: Track) => {
    const newTracks = new Set(selectedTracks);
    if (newTracks.has(track)) {
      newTracks.delete(track);
    } else {
      newTracks.add(track);
    }
    setSelectedTracks(newTracks);
  };

  const toggleLevel = (level: Level) => {
    const newLevels = new Set(selectedLevels);
    if (newLevels.has(level)) {
      newLevels.delete(level);
    } else {
      newLevels.add(level);
    }
    setSelectedLevels(newLevels);
  };

  const filteredLessons = mockLessons.filter(
    (lesson) => selectedTracks.has(lesson.track) && selectedLevels.has(lesson.level)
  );

  const todaysLessons = mockLessons.filter(l => l.level === mockUser.cefrLevel).slice(0,2);
  const dailyUnlock = mockUser.dailyUnlock;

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
            <CardTitle className="font-headline">Today&apos;s Daily Path</CardTitle>
            <CardDescription>
                {dailyUnlock?.unlocked ? "Complete today's lessons to maintain your streak and unlock tomorrow's content." : "Complete yesterday's review to unlock today's lessons."}
            </CardDescription>
        </CardHeader>
        <CardContent>
            {dailyUnlock?.unlocked ? (
                 <div className="space-y-4">
                    {todaysLessons.map(lesson => (
                        <Card key={lesson.id} className="bg-background">
                            <CardHeader>
                                <CardTitle className="text-lg">{lesson.title}</CardTitle>
                                <CardDescription>{lesson.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild>
                                    <Link href={`/dashboard/learn/${lesson.id}`}>Start <ArrowRight className="ml-2 h-4 w-4"/></Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                 </div>
            ) : (
                <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg text-center">
                    <Lock className="h-12 w-12 text-destructive mb-4" />
                    <h3 className="text-xl font-semibold">Content Locked</h3>
                    <p className="text-muted-foreground mb-4">You need to score {dailyUnlock?.requiredScore}% or higher on yesterday's review to unlock new lessons.</p>
                    <Button>Review Yesterday's Lessons</Button>
                </div>
            )}
        </CardContent>
      </Card>


      <div className="flex items-center gap-4 pt-6">
        <h2 className="text-2xl font-semibold font-headline">Lesson Library</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>Filter by Track</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {tracks.map((track) => (
              <DropdownMenuCheckboxItem
                key={track}
                checked={selectedTracks.has(track)}
                onCheckedChange={() => toggleTrack(track)}
                className="capitalize"
              >
                {track}
              </DropdownMenuCheckboxItem>
            ))}
            <DropdownMenuLabel>Filter by Level</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {levels.map((level) => (
              <DropdownMenuCheckboxItem
                key={level}
                checked={selectedLevels.has(level)}
                onCheckedChange={() => toggleLevel(level)}
              >
                {level}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {filteredLessons.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredLessons.map((lesson) => (
            <Card key={lesson.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>{lesson.title}</CardTitle>
                    <BookCopy className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>
                  <span className="capitalize">{lesson.track}</span> - Level {lesson.level}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 h-10">{lesson.description}</p>
                <Button asChild className="w-full">
                  <Link href={`/dashboard/learn/${lesson.id}`}>
                    Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No lessons match your filters.</p>
      )}
    </div>
  );
}
