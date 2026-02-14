'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, BrainCircuit, Smile, Activity } from "lucide-react";
import { mockUserStats } from "@/lib/data";
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { MoodCheck } from '@/components/mood-check';

const activityData = [
  { day: 'Mon', active: 1 },
  { day: 'Tue', active: 0 },
  { day: 'Wed', active: 1 },
  { day: 'Thu', active: 1 },
  { day: 'Fri', active: 0 },
  { day: 'Sat', active: 1 },
  { day: 'Sun', active: 1 },
];

export default function AnalyticsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">My Analytics</h1>
                <p className="text-muted-foreground">An overview of your learning patterns and progress.</p>
            </div>

            <MoodCheck />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Lessons Completed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{mockUserStats.lessonsCompleted}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Capsules Explored</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{mockUserStats.capsulesCompleted}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Average Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{mockUserStats.avgLessonScore}%</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Active Days (Last 7)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{mockUserStats.last7DaysActive}</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            Cognitive Load Index (MVP)
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p className="max-w-xs">An experimental metric estimating learning challenge. This is not a medical or psychological measure.</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </CardTitle>
                        <CardDescription>An estimate of how challenging your recent lessons have been.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-baseline gap-2">
                           <p className="text-4xl font-bold">{mockUserStats.cognitiveLoadIndex}</p>
                           <p className="text-muted-foreground">/ 100</p>
                        </div>
                        <Progress value={mockUserStats.cognitiveLoadIndex} />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Low Challenge</span>
                            <span>High Challenge</span>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           Affective Filter Index (MVP)
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p className="max-w-xs">An experimental metric of your learning mindset based on your self-report. This is not a medical or psychological measure.</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </CardTitle>
                        <CardDescription>An estimate of your emotional state towards learning.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="flex items-baseline gap-2">
                           <p className="text-4xl font-bold">{mockUserStats.affectiveFilterIndex}</p>
                           <p className="text-muted-foreground">/ 100</p>
                        </div>
                        <Progress value={mockUserStats.affectiveFilterIndex} />
                         <div className="flex justify-between text-xs text-muted-foreground">
                            <span>High Anxiety</span>
                            <span>High Confidence</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Activity /> Weekly Activity
                    </CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={activityData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis allowDecimals={false} />
                            <RechartsTooltip />
                            <Bar dataKey="active" fill="hsl(var(--primary))" name="Lessons/Capsules Completed" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

        </div>
    );
}
