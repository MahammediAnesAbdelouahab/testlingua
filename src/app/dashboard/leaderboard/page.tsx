'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockLeaderboard } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Crown, Trophy } from "lucide-react";
import { useUser } from "@/context/user-context";

export default function LeaderboardPage() {
    const { user: currentUser } = useUser();
    
    const getMedal = (rank: number) => {
        if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />;
        if (rank === 2) return <Trophy className="h-5 w-5 text-slate-400" />;
        if (rank === 3) return <Trophy className="h-5 w-5 text-orange-400" />;
        return <span className="font-mono text-sm">{rank}</span>;
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Leaderboard</h1>
                <p className="text-muted-foreground">See who is climbing the ranks in LinguaSphere.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Top Learners</CardTitle>
                    <CardDescription>Based on total XP earned.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead className="text-right">XP</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockLeaderboard.map((user, index) => (
                                <TableRow key={user.displayName} className={cn(currentUser && user.uid === currentUser.uid && 'bg-primary/10')}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center justify-center h-8 w-8">
                                          {getMedal(index + 1)}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={`https://avatar.vercel.sh/${user.displayName}.png`} alt={user.displayName} />
                                                <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{user.displayName}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-mono">{user.xp}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
