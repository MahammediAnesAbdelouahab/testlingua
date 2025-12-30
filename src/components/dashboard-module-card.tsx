
'use client';

import { ArrowRight, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface DashboardModuleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  progressValue: number;
  progressTotal: number;
  progressLabel: string;
  xp: number;
  href: string;
  gradient: string;
  disabled?: boolean;
}

export function DashboardModuleCard({
  icon: Icon,
  title,
  description,
  progressValue,
  progressTotal,
  progressLabel,
  xp,
  href,
  gradient,
  disabled = false,
}: DashboardModuleCardProps) {
  const progressPercentage = progressTotal > 0 ? (progressValue / progressTotal) * 100 : 0;

  return (
    <Card className={cn("flex flex-col overflow-hidden", disabled && "bg-muted/50")}>
      <CardHeader className={cn("bg-gradient-to-br p-4", gradient)}>
        <div className="flex items-start justify-between">
            <div className="p-3 bg-background/80 rounded-lg">
                <Icon className="h-6 w-6 text-primary" />
            </div>
            <p className="text-sm font-bold text-primary">+{xp} XP</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 space-y-2">
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
        <CardDescription className="text-sm min-h-[40px]">{description}</CardDescription>
        <div className="pt-2">
            <div className="flex justify-between items-center text-xs text-muted-foreground font-medium mb-1">
                <span>{progressValue} / {progressTotal} {progressLabel}</span>
                <span>{Math.round(progressPercentage)}%</span>
            </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" disabled={disabled}>
          <Link href={href}>
            {disabled ? 'Teacher only' : 'Continue'}
            {!disabled && <ArrowRight className="ml-2 h-4 w-4" />}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
