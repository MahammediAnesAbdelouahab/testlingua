'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockLessons, mockProgress, mockUser } from "@/lib/data";
import { CheckCircle, Edit, Shield, Target } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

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
        <div className="md:col-span-2">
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
                    <p className="text-center text-muted-foreground">No progress yet. Start a lesson to see your progress here!</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
