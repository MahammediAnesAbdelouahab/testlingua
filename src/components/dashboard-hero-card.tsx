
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
      <CardContent className="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          
          {/* Main info section */}
          <div className="flex-grow space-y-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Badge variant="secondary" className="bg-background/80 text-foreground text-xs">
                CEFR {userData.cefrLevel || 'B1'}
              </Badge>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
                 <Smile className="h-4 w-4 text-green-600" /> 
                 <span className="text-xs">{userData.mood}</span>
              </div>
            </div>
            
            <div>
                <p className="text-xs font-medium text-muted-foreground">Today&apos;s Goal: {userData.dailyGoalMinutes} mins</p>
                <div className="flex items-center gap-2">
                    <Progress value={progressPercentage} className="h-1.5" />
                    <span className="text-xs font-semibold">{userData.todayProgressMinutes} mins</span>
                </div>
            </div>

             <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 font-medium">
                    <Flame className="h-4 w-4 text-orange-500"/>
                    <span><span className="font-bold">{userData.streak}</span> Days Streak</span>
                </div>
                 <div className="flex items-center gap-1.5 font-medium">
                    <Trophy className="h-4 w-4 text-yellow-500"/>
                    <span><span className="font-bold">{userData.xp}</span> XP</span>
                </div>
            </div>
          </div>

          {/* Action section */}
          <div className="flex flex-col items-center gap-2 shrink-0 md:items-end">
            <Button asChild size="default" className="w-full md:w-auto">
                <Link href="/dashboard/learn">
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
            <Button asChild variant="link" className="p-0 h-auto text-xs">
                <Link href="/dashboard/analytics">View My Progress</Link>
            </Button>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
