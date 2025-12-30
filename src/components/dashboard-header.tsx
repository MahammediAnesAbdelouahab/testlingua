'use client';

import { Flame, Star, Trophy, Zap, Gift } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockUser } from '@/lib/data';
import { personalizeWeeklyMission } from '@/ai/flows/weekly-mission-personalization';
import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';

type Mission = Awaited<ReturnType<typeof personalizeWeeklyMission>>;

export function DashboardHeader() {
  const { toast } = useToast();
  const [mission, setMission] = useState<Mission | null>(null);
  const [isClaimed, setIsClaimed] = useState(mockUser.weeklyMission.claimed);

  useEffect(() => {
    personalizeWeeklyMission({
      userDisplayName: mockUser.displayName,
      userXP: mockUser.xp,
      userStreak: mockUser.streak,
      learningGoals: mockUser.learningGoals,
      pastActivity: mockUser.pastActivity,
    }).then(setMission);
  }, []);

  const handleClaimReward = () => {
    mockUser.xp += 20;
    mockUser.stars += 5;
    mockUser.weeklyMission.claimed = true;
    setIsClaimed(true);
    toast({
      title: "Reward Claimed!",
      description: "You've earned +20 XP and +5 Stars!",
    });
  };

  const userLevel = Math.floor(mockUser.xp / 1000) + 1;
  const xpForNextLevel = (userLevel) * 1000;
  const levelProgress = (mockUser.xp % 1000) / 10;
  
  const missionProgress = mission ? (mockUser.weeklyMission.completedLessons / mockUser.weeklyMission.lessonsTarget * 50) + (mockUser.weeklyMission.completedCapsules / mockUser.weeklyMission.capsulesTarget * 50) : 0;
  const canClaim = missionProgress >= 100 && !isClaimed;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
          <Flame className="h-4 w-4 text-muted-foreground text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mockUser.streak} days</div>
          <p className="text-xs text-muted-foreground">Keep it up!</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total XP</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mockUser.xp}</div>
          <p className="text-xs text-muted-foreground">{xpForNextLevel - mockUser.xp} to next level</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Stars</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mockUser.stars}</div>
          <p className="text-xs text-muted-foreground">Earned from completions</p>
        </CardContent>
      </Card>
      {mission ? (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Mission</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mission.missionTitle}</div>
            <p className="text-xs text-muted-foreground">
              {mission.xpReward} XP Reward
            </p>
             <Progress value={canClaim ? 100 : missionProgress} className="mt-2 h-2" />
             {canClaim && (
                <Button onClick={handleClaimReward} size="sm" className="mt-3 w-full">
                    <Gift className="mr-2 h-4 w-4"/> Claim Reward
                </Button>
            )}
             {isClaimed && (
                <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-3 text-center">Reward Claimed!</p>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Mission</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="h-6 w-3/4 animate-pulse rounded-md bg-muted-foreground/20"></div>
                <div className="mt-2 h-3 w-1/4 animate-pulse rounded-md bg-muted-foreground/20"></div>
                <div className="mt-2 h-2 w-full animate-pulse rounded-full bg-muted-foreground/20"></div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
