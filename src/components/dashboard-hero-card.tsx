
'use client';

import { ArrowRight, Flame, Star, Trophy, Smile } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/context/user-context';
import Link from 'next/link';

export function DashboardHeroCard() {
  const { userData } = useUser();

  if (!userData) {
      return null;
  }

  const progressPercentage = (userData.todayProgressMinutes / userData.dailyGoalMinutes) * 100;

  return (
    <Card className="bg-gradient-to-br from-blue-100 to-sky-200 dark:from-blue-900/50 dark:to-sky-900/50 border-sky-200 dark:border-sky-800">
      <CardContent className="p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="bg-background/80 text-foreground">
                CEFR {userData.cefrLevel || 'B1'}
              </Badge>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 text-muted-foreground" />
                <Star className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                 <Smile className="h-5 w-5 text-green-600" /> {userData.mood}
              </div>
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">Today&apos;s Goal: {userData.dailyGoalMinutes} mins</p>
                <div className="flex items-center gap-2">
                    <Progress value={progressPercentage} className="h-2" />
                    <span className="text-sm font-semibold">{userData.todayProgressMinutes} mins</span>
                </div>
            </div>
            <div className="flex items-center justify-between md:justify-start md:gap-6 text-sm">
                <div className="flex items-center gap-2 font-medium">
                    <Flame className="h-5 w-5 text-orange-500"/>
                    <p><span className="font-bold">{userData.streak}</span> Days Streak</p>
                </div>
                 <div className="flex items-center gap-2 font-medium">
                    <Trophy className="h-5 w-5 text-yellow-500"/>
                    <p><span className="font-bold">{userData.xp}</span> XP</p>
                </div>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center gap-2 md:items-end">
            <Button asChild size="lg" className="w-full md:w-auto">
                <Link href="/dashboard/learn">
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
            <Button asChild variant="link" className="p-0 h-auto">
                <Link href="/dashboard/analytics">View My Progress</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
