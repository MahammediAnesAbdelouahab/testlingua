import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { mockLessons, mockProgress, mockUser } from "@/lib/data";
import { CheckCircle, Edit, Shield } from "lucide-react";

export default function ProfilePage() {

  const getLessonTitle = (lessonId: string) => {
    return mockLessons.find(l => l.id === lessonId)?.title || "Unknown Lesson";
  }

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
              <p className="text-sm text-muted-foreground mt-2">Joined on {mockUser.createdAt.toLocaleDateString()}</p>
              <Button variant="outline" size="sm" className="mt-4">
                <Edit className="mr-2 h-4 w-4" /> Edit Profile
              </Button>
            </CardContent>
          </Card>
           <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Security</CardTitle>
                    <CardDescription>Manage your security settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="font-medium">Two-Factor Auth</span>
                        <Switch id="2fa-switch" />
                    </div>
                     <Button variant="outline" className="w-full">
                        <Shield className="mr-2 h-4 w-4" />
                        Change Password
                    </Button>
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
