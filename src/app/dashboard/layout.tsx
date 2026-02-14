'use client';

import Link from "next/link"
import Image from "next/image";
import {
  Menu,
  Bell,
  LogOut,
  Loader2,
  User,
} from "lucide-react"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { AppSidebar } from "@/components/app-sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUser, useAuth } from "@/context/user-context"
import { ClientOnly } from "@/components/client-only";
import { useToast } from "@/hooks/use-toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/');
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    try {
        await auth.signOut();
        toast({ title: "Logged Out", description: "You have been successfully logged out." });
        router.push('/');
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Logout Failed",
            description: error.message || "An unknown error occurred.",
        });
    }
  };
  
  if (isUserLoading || !user) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Desktop Sidebar (Floating Style) */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 p-4">
        <div className="flex-1 flex flex-col min-h-0 bg-card border rounded-2xl shadow-sm overflow-hidden">
          <AppSidebar />
        </div>
      </aside>

      <div className="flex flex-col flex-1 md:pl-64 transition-all duration-300">
        <header className="flex h-16 items-center border-b bg-card/50 backdrop-blur-md px-4 md:px-6 sticky top-0 z-30">
          <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0 w-[280px]">
              <AppSidebar onLinkClick={() => setIsMobileNavOpen(false)} />
            </SheetContent>
          </Sheet>
          
          <div className="flex flex-1 items-center justify-center md:hidden">
             <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold">
                  <Image src="/logo.png" alt="LinguaSphere Logo" width={28} height={28} className="h-7 w-auto"/>
                  <Image src="/nn1.png" alt="LinguaSphere" width="85" height="32" className="h-5 w-auto" />
              </Link>
          </div>

          <div className="flex items-center gap-2 justify-end">
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary">
              <Bell className="h-5 w-5" />
            </Button>
            <ClientOnly>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-offset-background transition-all hover:ring-2 hover:ring-primary/20">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${user.displayName}.png`} alt={user.displayName || ''} />
                      <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-headline">{user.displayName}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ClientOnly>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  )
}
