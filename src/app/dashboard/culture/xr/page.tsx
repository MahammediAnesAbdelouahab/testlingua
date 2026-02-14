
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Headset, PlayCircle, Star } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function XRScenarioPage() {

  return (
    <div className="flex flex-col gap-6">
       <div>
            <Button variant="ghost" asChild>
                <Link href="/dashboard/culture">
                    Back to Cultural Capsules
                </Link>
            </Button>
            <h1 className="text-3xl font-bold font-headline mt-2 flex items-center gap-2">
                <Headset /> XR Culture Mode
            </h1>
            <p className="text-muted-foreground">Immerse yourself in interactive 360° and VR scenarios.</p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Learn English in VR - Restaurant Lesson</CardTitle>
                <div className="flex items-center gap-2 pt-1">
                    <Badge>VR / 360° Video</Badge>
                    <Badge variant="secondary">Beginner</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="aspect-video w-full rounded-lg overflow-hidden border">
                     <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/bpU8Oczc_OA"
                        title="Learn English in VR - Virtual Reality English Lesson - Restaurant | LinguapracticaVR"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>
                 <p className="text-muted-foreground">
                    Practice ordering food, asking for the bill, and interacting with a waiter in this immersive virtual restaurant experience. Watch the video on your computer or with a VR headset for the full experience.
                </p>
                 <Button size="lg">
                    <PlayCircle className="mr-2"/> Start Interactive Mode (Coming Soon)
                </Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>More Scenarios</CardTitle>
                <CardDescription>Explore other immersive experiences.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
                 <Card className="p-4 flex justify-between items-center bg-muted/50">
                    <div>
                        <h3 className="font-semibold">Ordering Coffee in London</h3>
                        <p className="text-sm text-muted-foreground">Intermediate</p>
                    </div>
                    <Button variant="outline" disabled>Coming Soon</Button>
                 </Card>
                 <Card className="p-4 flex justify-between items-center bg-muted/50">
                    <div>
                        <h3 className="font-semibold">Business Meeting in New York</h3>
                        <p className="text-sm text-muted-foreground">Advanced</p>
                    </div>
                    <Button variant="outline" disabled>Coming Soon</Button>
                 </Card>
            </CardContent>
        </Card>
    </div>
  );
}
