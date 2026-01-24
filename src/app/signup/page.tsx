
'use client';

import { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useAuth, useFirestore } from "@/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const signupSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupFormValues = z.infer<typeof signupSchema>;


export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { displayName: '', email: '', password: '' },
  });


  const handleSignup = async (data: SignupFormValues) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      // Update Firebase Auth profile
      await updateProfile(user, { displayName: data.displayName });
      
      // Create user document in Firestore
      const userDocRef = doc(firestore, "users", user.uid);
      const newUser = {
        uid: user.uid,
        displayName: data.displayName,
        email: data.email,
        role: 'student',
        xp: 0,
        stars: 0,
        streak: 0,
        createdAt: new Date(),
        learningGoals: "",
        pastActivity: "",
        lastActiveAt: new Date(),
        dailyGoalMinutes: 30,
        todayProgressMinutes: 0,
        mood: 'Neutral',
        currentDayOffset: 0,
      };

      // Ensure the user document is created before redirecting to prevent a race condition.
      await setDoc(userDocRef, newUser);

      toast({ title: "Account Created", description: "Welcome to LinguaSphere!" });
      router.push('/dashboard');

    } catch (error: any) {
       if (error.code && error.code.startsWith('firestore/')) {
        const permissionError = new FirestorePermissionError({
          path: `users/${auth.currentUser?.uid || 'unknown'}`,
          operation: 'create',
          requestResourceData: { displayName: data.displayName, email: data.email },
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: error.message || "An unknown error occurred.",
      });
    }
  };

  return (
    <div className="flex min-h-screen w-full items-start justify-center bg-background p-4 pt-20">
      <Card className="mx-auto w-full max-w-sm">
        <CardContent className="flex flex-col items-center p-6">
          <div className="mb-4">
            <Image src="/logo.png" alt="LinguaSphere Logo" width={250} height={250} />
          </div>
          <CardDescription className="text-center text-lg mb-6">
            Start your language learning journey today.
          </CardDescription>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSignup)} className="grid gap-4 w-full">
              <FormField
                control={form.control}
                name="displayName"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="display-name">Display Name</Label>
                    <FormControl>
                      <Input id="display-name" placeholder="Alex" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="email">Email</Label>
                    <FormControl>
                      <Input id="email" type="email" placeholder="m@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="password">Password</Label>
                    <FormControl>
                      <Input id="password" type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                 {form.formState.isSubmitting ? 'Creating Account...' : 'Create an account'}
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
