'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CvForm } from "@/components/cv-form";
import { Award, Briefcase, CheckCircle, FileText } from "lucide-react";
import { mockUser, mockProgress, mockCertificates, issueNewCertificate } from "@/lib/data";
import { mockCultureProgress } from "@/lib/culture-data";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { InterviewPrep } from '@/components/interview-prep';

export default function CareerPage() {
    const { toast } = useToast();
    // Re-render component when certificates change
    const [certificates, setCertificates] = useState(mockCertificates);

    const completedLessons = mockProgress.filter(p => p.completed).length;
    const completedCapsules = mockCultureProgress.filter(c => c.status === 'completed').length;
    
    const LESSON_GOAL = 3;
    const CAPSULE_GOAL = 3;

    const isEligibleForCert = completedLessons >= LESSON_GOAL && completedCapsules >= CAPSULE_GOAL;
    
    const lessonProgress = Math.min((completedLessons / LESSON_GOAL) * 100, 100);
    const capsuleProgress = Math.min((completedCapsules / CAPSULE_GOAL) * 100, 100);


    const handleIssueCertificate = () => {
        const newCert = issueNewCertificate(mockUser.uid, "English Proficiency Milestone");
        if (newCert) {
            setCertificates([...certificates, newCert]);
            toast({
                title: "Certificate Issued!",
                description: "Congratulations! You've earned a new certificate."
            });
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Career Mode</h1>
                <p className="text-muted-foreground">Level up your professional skills, build your CV, and earn certificates.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Award className="h-5 w-5" />
                        Certificate Progress
                    </CardTitle>
                    <CardDescription>Complete learning goals to earn certificates. Your first certificate requires completing {LESSON_GOAL} lessons and {CAPSULE_GOAL} cultural capsules.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Lesson Completion: {completedLessons} / {LESSON_GOAL}</p>
                        <Progress value={lessonProgress} />
                    </div>
                     <div className="space-y-2">
                        <p className="text-sm font-medium">Culture Capsule Completion: {completedCapsules} / {CAPSULE_GOAL}</p>
                        <Progress value={capsuleProgress} />
                    </div>
                    {isEligibleForCert ? (
                        <div className="p-4 bg-green-100 dark:bg-green-900/50 border border-green-300 dark:border-green-800 rounded-lg text-center">
                            <p className="font-semibold text-green-800 dark:text-green-200">Congratulations! You are eligible for a new certificate.</p>
                             <Button onClick={handleIssueCertificate} className="mt-2">Issue My Certificate</Button>
                        </div>
                    ) : (
                         <p className="text-sm text-muted-foreground text-center pt-2">Keep learning to unlock your first certificate!</p>
                    )}
                </CardContent>
            </Card>

            <Tabs defaultValue="cv-builder">
                <TabsList className="grid w-full grid-cols-3 md:w-[600px]">
                    <TabsTrigger value="cv-builder"> <FileText className="mr-2"/>CV Builder</TabsTrigger>
                    <TabsTrigger value="certificates"><Award className="mr-2"/>My Certificates</TabsTrigger>
                    <TabsTrigger value="interview-prep"><Briefcase className="mr-2"/>Interview Prep</TabsTrigger>
                </TabsList>
                <TabsContent value="cv-builder">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">CV Profile</CardTitle>
                            <CardDescription>
                                Create and manage your professional profile. Use the AI assistant to suggest a powerful headline.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CvForm />
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="certificates">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">My Certificates</CardTitle>
                            <CardDescription>
                                View and verify your earned certificates.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {certificates.length > 0 ? (
                                certificates.map((cert, index) => (
                                    <div key={cert.id}>
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-4">
                                                <Award className="h-8 w-8 text-yellow-500" />
                                                <div>
                                                    <h3 className="font-semibold">{cert.title}</h3>
                                                    <p className="text-sm text-muted-foreground">Issued: {cert.issuedAt.toLocaleDateString()}</p>
                                                    <p className="text-xs text-muted-foreground mt-1">Code: {cert.verificationCode}</p>
                                                </div>
                                            </div>
                                            <Button variant="outline" size="sm">Verify</Button>
                                        </div>
                                        {index < certificates.length - 1 && <Separator className="mt-4" />}
                                    </div>
                                ))
                           ) : (
                            <p className="text-center text-muted-foreground py-8">You haven&apos;t earned any certificates yet.</p>
                           )}
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="interview-prep">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">AI Interview Prep</CardTitle>
                            <CardDescription>
                                Simulate a job interview and get practice questions from an AI.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <InterviewPrep />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
