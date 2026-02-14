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
  X,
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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onLinkClick) {
      onLinkClick();
    }
  };


  return (
    <div className={cn("border-r bg-card h-full flex flex-col", className)}>
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold">
          <Image src="/logo.png" alt="LinguaSphere Logo" width={100} height={100} />
          <Image src="/nn1.png" alt="LinguaSphere" width="120" height="40" />
        </Link>
         {/* Optional: Add a close button for the floating sidebar view */}
         <Button variant="ghost" size="icon" className="ml-auto md:hidden" onClick={onLinkClick}>
             <X className="h-4 w-4" />
         </Button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4 py-4">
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
          {userData?.role === 'admin' && (
             <Link
              key={adminNavItem.href}
              href={adminNavItem.href}
              onClick={handleLinkClick}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                pathname === adminNavItem.href && 'bg-muted text-primary'
              )}
            >
              <adminNavItem.icon className="h-4 w-4" />
              {adminNavItem.label}
            </Link>
          )}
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
  );
}
