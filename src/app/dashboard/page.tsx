'use client';

import Link from "next/link";
import { ArrowRight, BookOpen, BrainCircuit, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardHeader } from "@/components/dashboard-header";
import { mockUser, mockLessons } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-headline font-semibold md:text-2xl">
          Welcome back, {mockUser.displayName}!
        </h1>
      </div>
      <DashboardHeader />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <BookOpen className="h-5 w-5"/>
              Continue Learning
            </CardTitle>
            <CardDescription>Pick up where you left off.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {mockLessons.slice(0, 2).map((lesson) => (
              <div key={lesson.id} className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <h3 className="font-semibold">{lesson.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {lesson.track.charAt(0).toUpperCase() + lesson.track.slice(1)} - Level {lesson.level}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/dashboard/learn/${lesson.id}`}>
                    Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
            <div className="flex items-center justify-between rounded-lg border border-primary bg-primary/10 p-4">
                <div>
                  <h3 className="font-semibold">View Leaderboard</h3>
                  <p className="text-sm text-muted-foreground">
                    See how you rank against other learners.
                  </p>
                </div>
                <Button asChild size="sm">
                  <Link href="/dashboard/leaderboard">
                    View Leaderboard <Trophy className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
             <BrainCircuit className="h-5 w-5" />
              Onboarding
            </CardTitle>
            <CardDescription>Key features of LinguaSphere.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-col gap-3">
              <div className="p-3 bg-muted rounded-lg">
                <h3 className="font-semibold">LinguaEase</h3>
                <p className="text-sm text-muted-foreground">Micro-learning with instant AI feedback.</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <h3 className="font-semibold">LinguaCulture</h3>
                <p className="text-sm text-muted-foreground">Dive into cultural capsules.</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <h3 className="font-semibold">LinguaCareer</h3>
                <p className="text-sm text-muted-foreground">Build your CV and get certificates.</p>
              </div>
                <div className="p-3 bg-muted rounded-lg">
                <h3 className="font-semibold">LinguaAnalytics</h3>
                <p className="text-sm text-muted-foreground">Check your learning analytics.</p>
                 <Button asChild variant="link" className="p-0 h-auto mt-1">
                    <Link href="/dashboard/analytics">View Analytics <ArrowRight className="ml-1 h-4 w-4"/></Link>
                 </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
