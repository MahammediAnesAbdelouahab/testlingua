
'use client';

import { ArrowRight, Lock, type LucideIcon } from 'lucide-react';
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

  const disabledClasses = "bg-gradient-to-br from-orange-100/50 to-amber-200/50 dark:from-orange-900/20 dark:to-amber-900/20 text-orange-900/60 dark:text-orange-200/50";
  const disabledIconBg = "bg-background/40";
  const disabledTextColor = "text-orange-900/60 dark:text-orange-200/50";

  return (
    <Card className={cn(
        "flex flex-col overflow-hidden",
        disabled && "border-orange-200/50 dark:border-orange-800/30"
    )}>
      <CardHeader className={cn(
          "bg-gradient-to-br p-4",
          disabled ? disabledClasses : gradient
      )}>
        <div className="flex items-start justify-between">
            <div className={cn(
              "p-3 bg-background/80 rounded-lg",
              disabled && disabledIconBg
            )}>
                <Icon className={cn("h-6 w-6 text-primary", disabled && "text-orange-500/50")} />
            </div>
             <p className={cn("text-sm font-bold text-primary", disabled && "text-transparent")}>
                +{xp} XP
            </p>
        </div>
      </CardHeader>
      <CardContent className={cn(
          "flex-grow p-4 space-y-2",
          disabled && `bg-orange-50/20 dark:bg-orange-950/10 ${disabledTextColor}`
          )}>
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
        <CardDescription className={cn("text-sm min-h-[40px]", disabled ? "text-current opacity-80" : "")}>{description}</CardDescription>
        <div className="pt-2">
            <div className="flex justify-between items-center text-xs font-medium mb-1">
                <span>{progressValue} / {progressTotal} {progressLabel}</span>
                <span>{Math.round(progressPercentage)}%</span>
            </div>
          <Progress 
            value={progressPercentage} 
            className={cn("h-2", disabled && "[&>div]:bg-orange-400/50")}
          />
        </div>
      </CardContent>
      <CardFooter className={cn("p-4 pt-0", disabled && `bg-orange-50/20 dark:bg-orange-950/10`)}>
        <Button asChild className="w-full" disabled={disabled} variant={disabled ? "outline" : "default"}>
          <Link href={href}>
            {disabled ? <><Lock className="mr-2 h-4 w-4" /> Teacher only</> : 'Continue'}
            {!disabled && <ArrowRight className="ml-2 h-4 w-4" />}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
