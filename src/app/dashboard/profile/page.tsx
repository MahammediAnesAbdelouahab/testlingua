
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockUserStats } from "@/lib/data";
import { useUser } from "@/context/user-context";
import { Edit, HelpCircle, BookOpen, Target, Loader2, KeyRound } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { useFirestore } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { Input } from "@/components/ui/input";
import { upgradeToTeacher } from "@/app/actions/user";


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

function UpgradeToTeacherCard() {
  const { user, userData } = useUser();
  const { toast } = useToast();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (userData?.role === 'teacher') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <KeyRound /> Teacher Account
          </CardTitle>
          <CardDescription>
            You already have teacher access. You can create lessons and manage students from the "Teach" tab.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !code) return;
    setIsLoading(true);

    const result = await upgradeToTeacher(user.uid, code);

    if (result.success) {
      toast({
        title: 'Upgrade Successful!',
        description: 'You now have teacher access. Welcome to the Teacher Suite!',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Upgrade Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <KeyRound /> Upgrade to Teacher Account
        </CardTitle>
        <CardDescription>
          If you have a teacher access code, enter it here to unlock the Teacher Suite.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input 
            placeholder="Enter secret code" 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !code.trim()}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Upgrade
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}


export default function ProfilePage() {
  const { user, userData, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  if (isUserLoading || !user || !userData) {
    return (
        <div className="flex h-full w-full items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }

  const handleXrToggle = async (checked: boolean) => {
    const userDocRef = doc(firestore, "users", user.uid);
    try {
        await updateDoc(userDocRef, { wantsXrUpdates: checked });
        toast({
        title: "Preference Updated",
        description: `You will ${checked ? 'now' : 'no longer'} receive updates about XR features.`,
        });
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: error.message || "Could not update your preferences.",
        });
    }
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
                <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${userData.displayName}.png`} alt={userData.displayName || ''} />
                <AvatarFallback>{userData.displayName?.charAt(0)}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold">{userData.displayName}</h2>
              <p className="text-muted-foreground">{userData.email}</p>
               <div className="flex gap-2 items-center mt-2">
                {userData.role === 'teacher' && <Badge variant="destructive">Teacher</Badge>}
                {userData.cefrLevel && (
                    <Badge variant="secondary">CEFR Level: {userData.cefrLevel}</Badge>
                )}
               </div>
              <p className="text-sm text-muted-foreground mt-2">Joined on {userData.createdAt instanceof Date ? userData.createdAt.toLocaleDateString() : 'N/A'}</p>
              <Button variant="outline" size="sm" className="mt-4">
                <Edit className="mr-2 h-4 w-4" /> Edit Profile
              </Button>
            </CardContent>
          </Card>
          <UpgradeToTeacherCard />
        </div>
        <div className="md:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Placement Test</CardTitle>
                    <CardDescription>
                      {userData.cefrLevel ? "You can retake the test to re-evaluate your level." : "Take a test to determine your language level."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild variant="outline" className="w-full">
                       <Link href="/dashboard/learn/placement-test">
                          <Target className="mr-2 h-4 w-4" />
                          {userData.cefrLevel ? "Retake Test" : "Take Test"}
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
                            checked={!!userData.wantsXrUpdates}
                            onCheckedChange={handleXrToggle}
                        />
                    </div>
                </CardContent>
            </Card>
           <MoodCheck />
        </div>
      </div>
    </div>
  );
}
