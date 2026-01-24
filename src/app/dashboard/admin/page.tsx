
'use client';

import Link from "next/link";
import { PlusCircle, Users, Settings, Lock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/user-context";

function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Suite</h1>
        <p className="text-muted-foreground">Manage application content and users.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><PlusCircle/> Create Culture Capsule</CardTitle>
                <CardDescription>Add a new cultural lesson, including your own images or videos.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
                 <Button asChild>
                    <Link href="/dashboard/admin/create-capsule">
                        Create New Capsule <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Users/> User Management</CardTitle>
                <CardDescription>View and manage all users. (Coming Soon)</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
                <Button disabled>Manage Users</Button>
            </CardContent>
        </Card>
         <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Settings/> App Settings</CardTitle>
                <CardDescription>Configure global application settings. (Coming Soon)</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
                <Button disabled>App Settings</Button>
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
                    <CardTitle className="font-headline text-3xl">Admin Access Required</CardTitle>
                    <CardDescription className="text-lg">This feature is exclusively for administrators.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        The Admin Suite is restricted. Please contact support if you believe you should have access.
                    </p>
                    <Button asChild>
                        <Link href="/dashboard">Go to Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default function AdminPage() {
  const { userData } = useUser();

  if (userData?.role === 'admin') {
    return <AdminDashboard />;
  }
  return <AccessDenied />;
}
