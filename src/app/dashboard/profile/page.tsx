'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockUserStats } from "@/lib/data";
import { useUser } from "@/context/user-context";
import { Edit, HelpCircle, Loader2, KeyRound, CheckCircle, Camera } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Slider } from "@/components/ui/slider";
import { useState, useEffect, useRef } from "react";
import { useFirestore, useStorage, updateDocumentNonBlocking } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { updateProfile, updatePassword } from 'firebase/auth';
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import Image from 'next/image';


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

function TeacherAccessCard() {
  const { user, userData } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) return;
    setIsLoading(true);
    
    const userDocRef = doc(firestore, "users", user.uid);
    try {
        await updateDoc(userDocRef, { role: 'teacher' });
        toast({
            title: "Upgrade Successful!",
            description: "You now have teacher access. The page will reload to apply changes.",
        });
        setTimeout(() => window.location.reload(), 1500);
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Upgrade Failed",
            description: error.message || "Could not update your role. Please check security rules.",
        });
        setIsLoading(false);
    }
  };

  if (userData?.role === 'teacher') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <CheckCircle className="text-green-500"/> Teacher Account
          </CardTitle>
          <CardDescription>
            Teacher Suite is enabled for your account.
          </CardDescription>
        </CardHeader>
         <CardContent>
            <Button variant="outline" asChild>
              <Link href="/dashboard/teach">
                Go to Teacher Suite
              </Link>
            </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <KeyRound /> Teacher Access
        </CardTitle>
        <CardDescription>
          Enable teacher access to create lessons and manage student classrooms. This is a one-time action for this MVP.
        </CardDescription>
      </CardHeader>
      <CardContent>
          <Button onClick={handleUpgrade} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Enable Teacher Access
          </Button>
      </CardContent>
    </Card>
  );
}

const passwordSchema = z.object({
  newPassword: z.string().min(6, "Password must be at least 6 characters."),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
type PasswordFormValues = z.infer<typeof passwordSchema>;


export default function ProfilePage() {
  const { user, userData, isUserLoading } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState('');
  const [isUpdatingName, setIsUpdatingName] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isUpdatingAvatar, setIsUpdatingAvatar] = useState(false);
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { newPassword: '', confirmPassword: '' },
  });


  useEffect(() => {
    if (userData?.displayName) {
        setNewDisplayName(userData.displayName);
    }
  }, [userData?.displayName]);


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

  const handleProfileNameUpdate = async () => {
    if (!newDisplayName.trim()) {
      toast({ variant: "destructive", title: "Invalid Name", description: "Display name cannot be empty." });
      return;
    }
    if (newDisplayName.trim() === userData?.displayName) {
      setIsEditDialogOpen(false);
      return;
    }
    
    setIsUpdatingName(true);
    try {
      await updateProfile(user, { displayName: newDisplayName.trim() });
      const userDocRef = doc(firestore, "users", user.uid);
      await updateDoc(userDocRef, { displayName: newDisplayName.trim() });

      toast({ title: "Profile Updated", description: "Your display name has been changed." });
      setIsEditDialogOpen(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.message || "Could not update your profile.",
      });
    } finally {
      setIsUpdatingName(false);
    }
  };
  
  const handlePasswordUpdate = async (data: PasswordFormValues) => {
    if (!user) return;
    setIsUpdatingPassword(true);
    try {
      await updatePassword(user, data.newPassword);
      toast({ title: "Password Updated", description: "Your password has been changed successfully." });
      passwordForm.reset();
      setIsPasswordDialogOpen(false);
    } catch (error: any) {
      console.error(error);
      let description = "An unknown error occurred.";
      if (error.code === 'auth/requires-recent-login') {
        description = "This action is sensitive and requires recent authentication. Please log out and log back in to change your password.";
      } else {
        description = error.message;
      }
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: description,
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  };


  const handlePictureUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) {
        return;
    }
    const file = event.target.files[0];
    if (!file.type.startsWith('image/')) {
        toast({ variant: "destructive", title: "Invalid File", description: "Please select an image file." });
        return;
    }

    setIsUpdatingAvatar(true);
    try {
      const filePath = `profile-pictures/${user.uid}/${file.name}`;
      const fileRef = storageRef(storage, filePath);

      await uploadBytes(fileRef, file);
      const photoURL = await getDownloadURL(fileRef);

      setIsUpdatingAvatar(false);
      toast({ title: 'Upload complete!', description: "Finalizing profile update..." });

      updateProfile(user, { photoURL }).catch((error) => {
        toast({
            variant: "destructive",
            title: "Auth Update Failed",
            description: "Could not update your profile picture in authentication.",
        });
      });
      
      const userDocRef = doc(firestore, "users", user.uid);
      updateDocumentNonBlocking(userDocRef, { photoURL });
      setIsAvatarDialogOpen(false);

    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Upload Failed",
            description: error.message || "Could not upload your picture.",
        });
        setIsUpdatingAvatar(false);
    }
  };
  
    const handleSelectDefaultAvatar = async (photoURL: string) => {
        setIsUpdatingAvatar(true);
        try {
        await updateProfile(user, { photoURL });
        const userDocRef = doc(firestore, "users", user.uid);
        updateDocumentNonBlocking(userDocRef, { photoURL });

        toast({ title: "Avatar Updated", description: "Your new avatar has been set." });
        setIsAvatarDialogOpen(false);
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Update Failed",
                description: error.message || "Could not update your avatar.",
            });
        } finally {
            setIsUpdatingAvatar(false);
        }
    };

    const defaultAvatars = [
        'https://picsum.photos/seed/avatar1/200',
        'https://picsum.photos/seed/avatar2/200',
        'https://picsum.photos/seed/avatar3/200',
        'https://picsum.photos/seed/avatar4/200',
    ];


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
               <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handlePictureUpload} 
                hidden 
                accept="image/png, image/jpeg, image/gif"
              />
              <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                <DialogTrigger asChild>
                    <div className="relative group cursor-pointer">
                    <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${userData.displayName}.png`} alt={userData.displayName || ''} />
                        <AvatarFallback>{userData.displayName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        {isUpdatingAvatar ? (
                        <Loader2 className="h-8 w-8 animate-spin text-white" />
                        ) : (
                        <Camera className="h-8 w-8 text-white" />
                        )}
                    </div>
                    </div>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                    <DialogTitle>Choose Your Avatar</DialogTitle>
                    <DialogDescription>
                        Select a default avatar or upload your own.
                    </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-4 gap-4 py-4">
                        {defaultAvatars.map((avatarUrl, index) => (
                            <div key={index} className="relative aspect-square rounded-full overflow-hidden cursor-pointer group" onClick={() => handleSelectDefaultAvatar(avatarUrl)}>
                                <Image src={avatarUrl} alt={`Default Avatar ${index + 1}`} fill className="object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <CheckCircle className="h-8 w-8 text-white" />
                                </div>
                            </div>
                        ))}
                    </div>
                    <DialogFooter>
                        <Button 
                            variant="outline" 
                            className="w-full" 
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUpdatingAvatar}
                        >
                            Upload from device
                        </Button>
                    </DialogFooter>
                </DialogContent>
                </Dialog>

              <h2 className="text-xl font-semibold">{userData.displayName}</h2>
              <p className="text-muted-foreground">{userData.email}</p>
               <div className="flex gap-2 items-center mt-2">
                {userData.role === 'teacher' && <Badge variant="destructive">Teacher</Badge>}
                {userData.cefrLevel && (
                    <Badge variant="secondary">CEFR Level: {userData.cefrLevel}</Badge>
                )}
               </div>
              <p className="text-sm text-muted-foreground mt-2">Joined on {userData.createdAt instanceof Date ? userData.createdAt.toLocaleDateString() : 'N/A'}</p>
              
              <div className="flex items-center gap-2 mt-4">
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                        <Edit className="mr-2 h-4 w-4" /> Edit Name
                    </Button>
                    </DialogTrigger>
                    <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogDescription>
                        Update your display name. This will be visible on leaderboards.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="displayName" className="text-right">
                            Name
                        </Label>
                        <Input
                            id="displayName"
                            value={newDisplayName}
                            onChange={(e) => setNewDisplayName(e.target.value)}
                            className="col-span-3"
                        />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" onClick={handleProfileNameUpdate} disabled={isUpdatingName}>
                        {isUpdatingName && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save changes
                        </Button>
                    </DialogFooter>
                    </DialogContent>
                </Dialog>

                <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
                    <DialogTrigger asChild>
                         <Button variant="outline" size="sm">
                            <KeyRound className="mr-2 h-4 w-4" /> Change Password
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Change Password</DialogTitle>
                        </DialogHeader>
                        <Form {...passwordForm}>
                            <form onSubmit={passwordForm.handleSubmit(handlePasswordUpdate)} className="space-y-4">
                            <FormField
                                control={passwordForm.control}
                                name="newPassword"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>New Password</FormLabel>
                                    <FormControl>
                                    <Input type="password" placeholder="••••••••" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={passwordForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Confirm New Password</FormLabel>
                                    <FormControl>
                                    <Input type="password" placeholder="••••••••" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <DialogFooter>
                                <Button type="submit" disabled={isUpdatingPassword}>
                                    {isUpdatingPassword && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Change Password
                                </Button>
                            </DialogFooter>
                            </form>
                        </Form>
                    </DialogContent>
                </Dialog>
              </div>

            </CardContent>
          </Card>
          <TeacherAccessCard />
        </div>
        <div className="md:col-span-2 space-y-6">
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
