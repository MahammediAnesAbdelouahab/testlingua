
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Briefcase,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  User,
  Trophy,
  BarChart3,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LinguaSphereLogo } from './icons';
import { mockUser } from '@/lib/data';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/learn', icon: BookOpen, label: 'Learn' },
  { href: '/dashboard/culture', icon: Globe2, label: 'Culture' },
  { href: '/dashboard/career', icon: Briefcase, label: 'Career' },
  { href: '/dashboard/teach', icon: GraduationCap, label: 'Teach' },
  { href: '/dashboard/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { href: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
];

interface AppSidebarProps {
  className?: string;
  onLinkClick?: () => void;
}

export function AppSidebar({ className, onLinkClick }: AppSidebarProps) {
  const pathname = usePathname();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onLinkClick) {
      onLinkClick();
    }
  };


  return (
    <div className={cn("border-r bg-card", className)}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold">
            <LinguaSphereLogo className="h-6 w-6" />
            <span className="">LinguaSphere</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                onClick={handleLinkClick}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  pathname === href && 'bg-muted text-primary'
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4 border-t">
            <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard/profile" onClick={handleLinkClick}>
                    View Profile & Settings
                </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
