
'use client';

import { ArrowRight, Lock, type LucideIcon, Loader2 } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useUser } from '@/context/user-context';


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
  textColor?: string;
  progressColor?: string;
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
  textColor = 'text-primary',
  progressColor,
  disabled = false,
}: DashboardModuleCardProps) {
  const progressPercentage = progressTotal > 0 ? (progressValue / progressTotal) * 100 : 0;
  
  const cardContent = (
    <Card className={cn(
        "flex flex-col overflow-hidden h-full",
        disabled ? "border-orange-200/50 dark:border-orange-800/30" : ""
    )}>
      <CardHeader className={cn(
          "bg-gradient-to-br p-4",
          disabled ? 'from-orange-100/50 to-amber-200/50 dark:from-orange-900/20 dark:to-amber-900/20' : gradient
      )}>
        <div className="flex items-start justify-between">
            <div className={cn(
              "p-3 bg-background/80 rounded-lg",
               disabled && "bg-background/40"
            )}>
                <Icon className={cn("h-6 w-6", disabled ? "text-orange-500/50" : textColor)} />
            </div>
             <p className={cn("text-sm font-bold", disabled ? "text-orange-900/50 dark:text-orange-200/50" : textColor)}>
                +{xp} XP
            </p>
        </div>
      </CardHeader>
      <CardContent className={cn(
          "flex-grow p-4 space-y-2",
          disabled && `bg-orange-50/20 dark:bg-orange-950/10 text-orange-900/60 dark:text-orange-200/50`
          )}>
        <CardTitle className={cn("font-headline text-xl", textColor, title === 'LinguaTeach' && 'flex items-center gap-2')}>{title} {title === 'LinguaTeach' && <span className="text-xs font-medium text-current opacity-80">(For Subject Experts)</span>}</CardTitle>
        <CardDescription className={cn("text-sm min-h-[40px]", disabled ? "text-current opacity-80" : "text-muted-foreground")}>{description}</CardDescription>
        <div className="pt-2">
            <div className={cn(
                "flex justify-between items-center text-xs font-medium mb-1",
                disabled ? "text-current" : "text-muted-foreground"
            )}>
                <span>{progressValue} / {progressTotal} {progressLabel}</span>
                <span>{Math.round(progressPercentage)}%</span>
            </div>
          <Progress 
            value={progressPercentage} 
            className={cn("h-2", disabled && "[&>div]:bg-orange-400/50")}
            indicatorClassName={progressColor}
          />
        </div>
      </CardContent>
      <CardFooter className={cn("p-4 pt-0", disabled && `bg-orange-50/20 dark:bg-orange-950/10`)}>
        {disabled ? (
            <Button asChild className="w-full" variant="outline">
              <Link href="/dashboard/profile">
                <Lock className="mr-2 h-4 w-4" /> Teacher only
              </Link>
            </Button>
        ) : (
            <Button asChild className="w-full">
              <Link href={href}>
                Start <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        )}
      </CardFooter>
    </Card>
  );

  return cardContent;
}
