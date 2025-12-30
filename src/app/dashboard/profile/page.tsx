'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockLessons, mockProgress, mockUser, mockUserStats } from "@/lib/data";
import { CheckCircle, Edit, Shield, Target, BookOpen, HelpCircle } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

function MoodCheck() {
    const { toast } = useToast();
    const [confidence, setConfidence] = useState(3);
    const [anxiety, setAnxiety] = useState(2);
    const [motivation, setMotivation] = useState(4);

    const handleSubmit = () => {
        // In a real app, this would be saved to Firestore.
        // For MVP, this placeholder heuristic updates a mock object.
        const confidenceScore = confidence * 20;
        const anxietyScore = (6 - anxiety) * 20; // Inverted
        const motivationScore = motivation * 20;
        
        mockUserStats.affectiveFilterIndex = Math.round((confidenceScore + anxietyScore + motivationScore) / 3);

        toast({
            title: "Mood Check Saved",
            description: "Your affective filter index has been updated.",
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    Affective Filter Check-in
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="max-w-xs">This is an MVP estimate of your emotional state towards learning, not a psychological diagnosis.</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </CardTitle>
                <CardDescription>How are you feeling about your learning today?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-3">
                    <Label>I feel confident speaking today. ({confidence})</Label>
                    <Slider defaultValue={[confidence]} max={5} min={1} step={1} onValueChange={(v) => setConfidence(v[0])} />
                </div>
                 <div className="space-y-3">
                    <Label>I feel anxious about making mistakes. ({anxiety})</Label>
                    <Slider defaultValue={[anxiety]} max={5} min={1} step={1} onValueChange={(v) => setAnxiety(v[0])} />
                </div>
                 <div className="space-y-3">
                    <Label>I feel motivated to learn. ({motivation})</Label>
                    <Slider defaultValue={[motivation]} max={5} min={1} step={1} onValueChange={(v) => setMotivation(v[0])} />
                </div>
                <Button onClick={handleSubmit}>Save Mood Check</Button>
            </CardContent>
        </Card>
    );
}

export default function ProfilePage() {
  const { toast } = useToast();

  const getLessonTitle = (lessonId: string) => {
    return mockLessons.find(l => l.id === lessonId)?.title || "Unknown Lesson";
  }

  const handleXrToggle = (checked: boolean) => {
    mockUser.wantsXrUpdates = checked;
    toast({
      title: "Preference Updated",
      description: `You will ${checked ? 'now' : 'no longer'} receive updates about XR features.`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Profile & Settings</h1>
        <p className="text-muted-foreground">Manage your account and track your progress.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">My Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={`https://avatar.vercel.sh/${mockUser.displayName}.png`} alt={mockUser.displayName} />
                <AvatarFallback>{mockUser.displayName.charAt(0)}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold">{mockUser.displayName}</h2>
              <p className="text-muted-foreground">{mockUser.email}</p>
              {mockUser.cefrLevel && (
                <Badge variant="secondary" className="mt-2">CEFR Level: {mockUser.cefrLevel}</Badge>
              )}
              <p className="text-sm text-muted-foreground mt-2">Joined on {mockUser.createdAt.toLocaleDateString()}</p>
              <Button variant="outline" size="sm" className="mt-4">
                <Edit className="mr-2 h-4 w-4" /> Edit Profile
              </Button>
            </CardContent>
          </Card>
           <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Placement Test</CardTitle>
                    <CardDescription>
                      {mockUser.cefrLevel ? "You can retake the test to re-evaluate your level." : "Take a test to determine your language level."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild variant="outline" className="w-full">
                       <Link href="/dashboard/learn/placement-test">
                          <Target className="mr-2 h-4 w-4" />
                          {mockUser.cefrLevel ? "Retake Test" : "Take Test"}
                       </Link>
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className="space-y-0.5">
                            <Label htmlFor="xr-updates">XR Updates</Label>
                            <p className="text-xs text-muted-foreground">
                                Get notified about new XR/VR features.
                            </p>
                        </div>
                        <Switch
                            id="xr-updates"
                            defaultChecked={mockUser.wantsXrUpdates}
                            onCheckedChange={handleXrToggle}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Lesson Progress</CardTitle>
              <CardDescription>A summary of your completed lessons and scores.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProgress.length > 0 ? mockProgress.map((p, index) => (
                  <div key={p.id}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <CheckCircle className={p.completed ? "text-green-500" : "text-muted"} />
                            <div>
                                <h3 className="font-semibold">{getLessonTitle(p.lessonId)}</h3>
                                <p className="text-sm text-muted-foreground">
                                    Last updated: {p.updatedAt.toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                           <p className={`font-semibold ${p.score > 80 ? 'text-green-600' : 'text-orange-500'}`}>
                             {p.score}%
                           </p>
                           <p className="text-sm text-muted-foreground">Score</p>
                        </div>
                    </div>
                    {index < mockProgress.length - 1 && <Separator className="mt-4" />}
                  </div>
                )) : (
                     <div className="text-center text-muted-foreground py-8 rounded-lg bg-secondary/50">
                        <BookOpen className="mx-auto h-12 w-12" />
                        <h3 className="mt-4 text-lg font-semibold">No Lessons Completed Yet</h3>
                        <p className="mt-1 text-sm">Your progress will appear here once you complete a lesson.</p>
                        <Button asChild size="sm" className="mt-4">
                            <Link href="/dashboard/learn">Start a Lesson</Link>
                        </Button>
                    </div>
                )}
              </div>
            </CardContent>
          </Card>
           <MoodCheck />
        </div>
      </div>
    </div>
  );
}
