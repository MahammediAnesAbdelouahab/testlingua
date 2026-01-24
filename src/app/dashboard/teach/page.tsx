'use client';

import Link from "next/link";
import { GraduationCap, LayoutGrid, Lightbulb, Users, BarChart3, Lock, ArrowRight, FileText, PlusCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/user-context";

function TeacherDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">LinguaTeach Suite</h1>
        <p className="text-muted-foreground">Specialized tools for subject-matter experts teaching in English.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">My Lessons</CardTitle>
                <CardDescription>3 lessons created</CardDescription>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Class Sessions</CardTitle>
                <CardDescription>5 sessions hosted</CardDescription>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Active Sessions</CardTitle>
                <CardDescription>1 session currently open</CardDescription>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Total Students</CardTitle>
                <CardDescription>28 unique students</CardDescription>
            </CardHeader>
        </Card>
      </div>

       <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col">
              <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><LayoutGrid/> AI Lesson Adapter</CardTitle>
                  <CardDescription>Adapt a subject topic into a simple English lesson for your students.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                  <Button asChild>
                    <Link href="/dashboard/teach/adapter">
                        Open Lesson Adapter <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
              </CardContent>
          </Card>
           <Card className="flex flex-col">
              <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><FileText/> AI Content-to-Lesson</CardTitle>
                  <CardDescription>Paste your own content and have the AI convert it into a structured lesson flow.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                  <Button asChild>
                    <Link href="/dashboard/teach/content-flow">
                        Open Content Converter <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
              </CardContent>
          </Card>
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Lightbulb/> AI ESP Assistant</CardTitle>
                    <CardDescription>Generate content for Business, Medical, or other English for Specific Purposes (ESP) scenarios.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                     <Button asChild>
                        <Link href="/dashboard/teach/esp-assistant">
                            Open ESP Assistant <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><PlusCircle/> Create Culture Capsule</CardTitle>
                    <CardDescription>Add a new cultural lesson, including your own images or videos.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                     <Button asChild>
                        <Link href="/dashboard/teach/create-capsule">
                            Create New Capsule <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Users/> Classroom Live Mode</CardTitle>
                    <CardDescription>Host interactive sessions with your students using a unique join code.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                    <Button disabled>Start a Session</Button>
                </CardContent>
            </Card>
       </div>
    </div>
  );
}

function AccessDenied() {
    return (
        <div className="flex flex-1 items-center justify-center p-4">
            <Card className="w-full max-w-lg text-center">
                <CardHeader>
                    <div className="mx-auto bg-destructive text-destructive-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                        <Lock className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Teacher Access Required</CardTitle>
                    <CardDescription className="text-lg">This feature is exclusively for teachers.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        The Teacher Suite provides tools for creating lessons and managing students. If you are an educator, you can enable teacher access on your profile page.
                    </p>
                    <Button asChild>
                        <Link href="/dashboard/profile">Go to Profile</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default function TeachPage() {
  const { userData } = useUser();

  if (userData?.role === 'teacher') {
    return <TeacherDashboard />;
  }
  return <AccessDenied />;
}
