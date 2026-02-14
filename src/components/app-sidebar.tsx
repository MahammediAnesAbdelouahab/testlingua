'use client';

import Link from 'next/link';
import Image from "next/image";
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Briefcase,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Trophy,
  BarChart3,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useUser } from '@/context/user-context';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/mood', icon: Smile, label: 'Mood Check' },
  { href: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/dashboard/learn', icon: BookOpen, label: 'Learn' },
  { href: '/dashboard/culture', icon: Globe2, label: 'Culture' },
  { href: '/dashboard/career', icon: Briefcase, label: 'Career' },
  { href: '/dashboard/teach', icon: GraduationCap, label: 'Teach' },
  { href: '/dashboard/leaderboard', icon: Trophy, label: 'Leaderboard' },
];

const adminNavItem = { href: '/dashboard/admin', icon: ShieldCheck, label: 'Admin' };

interface AppSidebarProps {
  className?: string;
  onLinkClick?: () => void;
}

export function AppSidebar({ className, onLinkClick }: AppSidebarProps) {
  const pathname = usePathname();
  const { userData } = useUser();

  const handleLinkClick = () => {
    if (onLinkClick) {
      onLinkClick();
    }
  };

  return (
    <div className={cn("bg-card h-full flex flex-col", className)}>
      {/* Hide logo section on mobile to avoid double logos when header is visible */}
      <div className="hidden md:flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold" onClick={handleLinkClick}>
          <Image src="/logo.png" alt="LinguaSphere Logo" width={32} height={32} className="h-8 w-auto" />
          <Image src="/nn1.png" alt="LinguaSphere" width="100" height="32" className="h-5 w-auto" />
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6">
        <nav className="grid items-start px-3 text-sm font-medium gap-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              onClick={handleLinkClick}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-muted-foreground transition-all duration-200 hover:text-primary hover:bg-muted/50',
                pathname === href && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground shadow-md shadow-primary/20'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          ))}
          {userData?.role === 'admin' && (
             <Link
              key={adminNavItem.href}
              href={adminNavItem.href}
              onClick={handleLinkClick}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-muted-foreground transition-all duration-200 hover:text-primary hover:bg-muted/50',
                pathname === adminNavItem.href && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground shadow-md shadow-primary/20'
              )}
            >
              <adminNavItem.icon className="h-5 w-5" />
              <span>{adminNavItem.label}</span>
            </Link>
          )}
        </nav>
      </div>
      
      <div className="mt-auto p-4 border-t bg-muted/5">
          <Button variant="outline" className="w-full rounded-xl border-dashed hover:border-primary hover:text-primary" asChild>
              <Link href="/dashboard/profile" onClick={handleLinkClick}>
                  Profile & Settings
              </Link>
          </Button>
      </div>
    </div>
  );
}
