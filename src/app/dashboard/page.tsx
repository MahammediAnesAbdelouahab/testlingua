'use client';

import Link from 'next/link';
import { BookOpen, Briefcase, Globe2, GraduationCap, User, Bell } from 'lucide-react';
import { mockUser, mockProgress, mockLessons } from '@/lib/data';
import { mockCultureProgress, mockCulturalCapsules } from '@/lib/culture-data';
import { DashboardHeroCard } from '@/components/dashboard-hero-card';
import { DashboardModuleCard } from '@/components/dashboard-module-card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function DashboardPage() {
  const easeProgress = mockProgress.filter((p) => p.completed).length;
  const easeTotal = mockLessons.length;
  const cultureProgress = mockCultureProgress.filter((p) => p.status === 'completed').length;
  const cultureTotal = mockCulturalCapsules.length;
  // Placeholders for career and teach progress
  const careerProgress = 1;
  const careerTotal = 4;
  const teachProgress = mockUser.role === 'teacher' ? 3 : 0;
  const teachTotal = 10;

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-headline font-semibold md:text-2xl">
          Welcome back, {mockUser.displayName}!
        </h1>
        <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`https://avatar.vercel.sh/${mockUser.displayName}.png`} alt={mockUser.displayName} />
                    <AvatarFallback>{mockUser.displayName.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/">
                    <span>Log out</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
      
      <DashboardHeroCard />

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardModuleCard
          icon={BookOpen}
          title="LinguaEase"
          description="Learn English the way your brain learns best."
          progressValue={easeProgress}
          progressTotal={easeTotal}
          progressLabel="Lessons"
          xp={mockUser.xp}
          href="/dashboard/learn"
          gradient="from-cyan-100 to-blue-100 dark:from-cyan-900/50 dark:to-blue-900/50"
        />
        <DashboardModuleCard
          icon={GraduationCap}
          title="LinguaTeach"
          description="Your AI assistant for teaching English in your field."
          progressValue={teachProgress}
          progressTotal={teachTotal}
          progressLabel="Lessons Created"
          xp={0}
          href="/dashboard/teach"
          gradient="from-orange-100 to-amber-100 dark:from-orange-900/50 dark:to-amber-900/50"
          disabled={mockUser.role !== 'teacher'}
        />
        <DashboardModuleCard
          icon={Globe2}
          title="LinguaCulture"
          description="Immerse yourself in English culture beyond the classroom."
          progressValue={cultureProgress}
          progressTotal={cultureTotal}
          progressLabel="Capsules"
          xp={cultureProgress * 3}
          href="/dashboard/culture"
          gradient="from-purple-100 to-violet-100 dark:from-purple-900/50 dark:to-violet-900/50"
        />
        <DashboardModuleCard
          icon={Briefcase}
          title="LinguaCareer"
          description="Professional English tailored to your future career."
          progressValue={careerProgress}
          progressTotal={careerTotal}
          progressLabel="Packs"
          xp={5}
          href="/dashboard/career"
          gradient="from-blue-100 to-sky-100 dark:from-blue-900/50 dark:to-sky-900/50"
        />
      </div>
    </>
  );
}
