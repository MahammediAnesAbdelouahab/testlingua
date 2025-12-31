'use client';

import { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';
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
import { LinguaSphereLogo } from "@/components/icons";
import { useUser } from '@/context/user-context';

export default function SignupPage() {
  const router = useRouter();
  const { user, setUser } = useUser();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');

  const handleSignup = () => {
    // In a real app, you would perform validation and API calls here.
    // For this mock implementation, we just update the user context.
    if (displayName.trim()) {
      setUser({ ...user, displayName: displayName.trim(), email, uid: `user_${Date.now()}` });
      router.push('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <LinguaSphereLogo className="h-12 w-12" />
          </div>
          <CardTitle className="text-2xl font-headline">Create your account</CardTitle>
          <CardDescription>
            Start your language learning journey today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
             <div className="grid gap-2">
              <Label htmlFor="display-name">Display Name</Label>
              <Input 
                id="display-name" 
                placeholder="Alex" 
                required 
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" />
            </div>
            <Button onClick={handleSignup} className="w-full">
              Create an account
            </Button>
          </div>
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
