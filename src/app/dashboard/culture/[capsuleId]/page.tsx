'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, Bookmark, CheckCircle, Info } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { mockCulturalCapsules, mockCultureProgress } from '@/lib/culture-data';
import { mockUser } from '@/lib/data';
import type { CultureProgress } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

export default function CapsuleDetailPage() {
  const params = useParams();
  const capsuleId = params.capsuleId as string;
  const capsule = mockCulturalCapsules.find((c) => c.id === capsuleId);
  const { toast } = useToast();

  const initialProgress = mockCultureProgress.find(p => p.capsuleId === capsuleId);

  const [progress, setProgress] = useState<CultureProgress | undefined>(initialProgress);
  const [reflection, setReflection] = useState(initialProgress?.reflection || "");

  if (!capsule) {
    notFound();
  }
  
  const handleSave = () => {
    const newProgress: CultureProgress = {
        uid: mockUser.uid,
        capsuleId: capsule.id,
        status: 'saved',
        updatedAt: new Date(),
        reflection: progress?.reflection || ""
    };
    // In a real app, you would save this to Firestore.
    const existingIndex = mockCultureProgress.findIndex(p => p.capsuleId === capsuleId);
    if(existingIndex > -1) {
      mockCultureProgress[existingIndex] = newProgress;
    } else {
      mockCultureProgress.push(newProgress);
    }
    setProgress(newProgress);
    toast({ title: 'Capsule Saved!', description: 'You can find it in your profile later.' });
  }

  const handleComplete = () => {
    const newProgress: CultureProgress = {
        uid: mockUser.uid,
        capsuleId: capsule.id,
        status: 'completed',
        updatedAt: new Date(),
        reflection: reflection
    };

    const existingIndex = mockCultureProgress.findIndex(p => p.capsuleId === capsuleId);
    let xpGained = 0;
    
    // Only award XP if it wasn't completed before
    if(existingIndex === -1 || mockCultureProgress[existingIndex].status !== 'completed') {
      mockUser.xp += 3;
      xpGained = 3;
    }

    if(existingIndex > -1) {
      mockCultureProgress[existingIndex] = newProgress;
    } else {
      mockCultureProgress.push(newProgress);
    }

    setProgress(newProgress);
    toast({ 
      title: 'Capsule Completed!', 
      description: `Great job! You've earned ${xpGained} XP.`
    });
  }

  const handleSaveReflection = () => {
    if (!progress) return;
    const newProgress = { ...progress, reflection: reflection, updatedAt: new Date() };
    
    const existingIndex = mockCultureProgress.findIndex(p => p.capsuleId === capsuleId);
     if(existingIndex > -1) {
      mockCultureProgress[existingIndex] = newProgress;
    }
    setProgress(newProgress);
    toast({ title: 'Reflection Saved!', description: 'Your thoughts have been recorded.' });
  }
  
  return (
    <div className="p-4 max-w-4xl mx-auto">
        <Link href="/dashboard/culture" className="text-sm text-muted-foreground hover:text-primary flex items-center mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cultural Capsules
        </Link>
      <Card>
        <div className="relative w-full aspect-video bg-slate-200 dark:bg-slate-800 rounded-t-lg overflow-hidden">
            {capsule.mediaType === 'video' && capsule.videoUrl ? (
                <video src={capsule.videoUrl} controls className="absolute top-0 left-0 w-full h-full object-cover">
                    Your browser does not support the video tag.
                </video>
             ) : capsule.mediaType === 'video' && capsule.videoId ? (
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${capsule.videoId}`}
                title={capsule.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <Image
                src={capsule.imageUrl}
                alt={capsule.title}
                fill
                className="object-cover"
                data-ai-hint={capsule.imageHint}
              />
            )}
        </div>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="font-headline text-3xl">{capsule.title}</CardTitle>
              <CardDescription>{capsule.region}</CardDescription>
            </div>
            {progress && (
                <Badge className={progress.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'}>
                    {progress.status.charAt(0).toUpperCase() + progress.status.slice(1)}
                </Badge>
            )}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {capsule.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">{capsule.shortText}</p>
            <Separator />
            <div className="prose prose-sm max-w-none text-foreground" dangerouslySetInnerHTML={{ __html: capsule.longText }} />

            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>A Note on Culture</AlertTitle>
                <AlertDescription>
                 Cultural norms are generalized observations. This can vary by context, region, and individual personality. Always be mindful of the specific situation!
                </AlertDescription>
            </Alert>
            
            <div className="space-y-2">
                <Label htmlFor="reflection">Cross-Cultural Task: Your Reflection</Label>
                <p className="text-sm text-muted-foreground">In 2-3 sentences, compare this cultural norm with your local context.</p>
                <Textarea 
                    id="reflection"
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="Type your reflection here..."
                    rows={4}
                />
                <Button variant="secondary" size="sm" onClick={handleSaveReflection} disabled={!reflection.trim() || !progress}>Save Reflection</Button>
            </div>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row gap-2 bg-muted/50 p-4 rounded-b-lg">
           <Button variant="outline" onClick={handleSave} disabled={progress?.status === 'saved'}>
                <Bookmark className="mr-2 h-4 w-4" /> 
                {progress?.status === 'saved' ? 'Saved for Later' : 'Save for Later'}
            </Button>
           <Button onClick={handleComplete} disabled={progress?.status === 'completed'}>
                <CheckCircle className="mr-2 h-4 w-4" /> 
                {progress?.status === 'completed' ? 'Completed' : 'Mark as Complete'}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
