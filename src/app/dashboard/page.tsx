'use client';

import { BookOpen, Briefcase, Globe2, GraduationCap } from 'lucide-react';
import { useUser } from '@/context/user-context';
import { mockMicroLessons } from '@/lib/data';
import { mockCultureProgress, mockCulturalCapsules } from '@/lib/culture-data';
import { DashboardHeroCard } from '@/components/dashboard-hero-card';
import { DashboardModuleCard } from '@/components/dashboard-module-card';
import { mockProgress } from '@/lib/data';
import { MoodCheck } from '@/components/mood-check';

export default function DashboardPage() {
  const { userData } = useUser();

  if (!userData) {
      return null; // Or a loading skeleton
  }

  const easeProgress = mockProgress.filter(p => p.completed).length;
  const easeTotal = mockMicroLessons.length;
  const cultureProgress = mockCultureProgress.filter((p) => p.status === 'completed').length;
  const cultureTotal = mockCulturalCapsules.length;
  // Placeholders for career and teach progress
  const careerProgress = 1;
  const careerTotal = 4;
  const teachProgress = userData.role === 'teacher' ? 3 : 0;
  const teachTotal = 10;

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-headline font-semibold md:text-2xl">
          Welcome back, {userData.displayName}!
        </h1>
      </div>
      
      <DashboardHeroCard />

      <MoodCheck />

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardModuleCard
          icon={BookOpen}
          title="LinguaEase"
          description="Learn English the way your brain learns best."
          progressValue={easeProgress}
          progressTotal={easeTotal}
          progressLabel="Lessons"
          xp={userData.xp}
          href="/dashboard/learn"
          gradient="from-green-100 to-cyan-100 dark:from-green-900/50 dark:to-cyan-900/50"
          textColor="text-green-800 dark:text-green-200"
          progressColor="bg-green-500"
        />
        <DashboardModuleCard
          icon={GraduationCap}
          title="LinguaTeach"
          description="Adapt your subject material for English-language instruction."
          progressValue={teachProgress}
          progressTotal={teachTotal}
          progressLabel="Lessons Adapted"
          xp={0}
          href="/dashboard/teach"
          gradient="from-orange-100 to-amber-100 dark:from-orange-900/50 dark:to-amber-900/50"
          textColor="text-orange-800 dark:text-orange-200"
          progressColor="bg-orange-500"
          disabled={userData.role !== 'teacher'}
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
          textColor="text-purple-800 dark:text-purple-200"
          progressColor="bg-purple-500"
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
          textColor="text-blue-800 dark:text-blue-200"
          progressColor="bg-blue-500"
        />
      </div>
    </>
  );
}
