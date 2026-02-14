'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams, notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, PlayCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockXRScenarios } from '@/lib/culture-data';
import type { XRScenario } from '@/lib/types';
import { cn } from '@/lib/utils';

// Player Component for a single scenario
function XRScenarioPlayer({ scenario }: { scenario: XRScenario }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/dashboard/culture/xr">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scenarios
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{scenario.title}</CardTitle>
          <div className="flex items-center gap-2 pt-1">
            <Badge>{scenario.badgeText}</Badge>
            <Badge variant="secondary">{scenario.level}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="aspect-video w-full rounded-lg overflow-hidden border">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${scenario.videoId}`}
              title={scenario.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-muted-foreground">{scenario.description}</p>
          <Button size="lg" disabled>
            <PlayCircle className="mr-2" /> Start Interactive Mode (Coming Soon)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// Selection Component to list all scenarios
function XRScenarioSelector() {
  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/dashboard/culture">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cultural Capsules
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline mt-2">XR Culture Mode</h1>
        <p className="text-muted-foreground">Select an immersive scenario to begin your practice.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockXRScenarios.map((scenario) => (
          <Card key={scenario.id} className={cn("flex flex-col overflow-hidden", scenario.disabled && "bg-muted/50")}>
            <div className="relative h-48 w-full">
              <Image
                src={scenario.imageUrl}
                alt={scenario.title}
                fill
                className={cn("object-cover", scenario.disabled && "grayscale")}
                data-ai-hint={scenario.imageHint}
              />
            </div>
            <CardHeader>
              <CardTitle>{scenario.title}</CardTitle>
              <div className="flex items-center gap-2 pt-1">
                <Badge>{scenario.badgeText}</Badge>
                <Badge variant="secondary">{scenario.level}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{scenario.description}</CardDescription>
            </CardContent>
            <CardContent>
              {scenario.disabled ? (
                <Button disabled className="w-full">Coming Soon</Button>
              ) : (
                <Button asChild className="w-full">
                  <Link href={`/dashboard/culture/xr?scenario=${scenario.id}`}>
                    <PlayCircle className="mr-2 h-4 w-4" />
                    Launch Scenario
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


function XRPageContent() {
  const searchParams = useSearchParams();
  const scenarioId = searchParams.get('scenario');

  if (scenarioId) {
    const scenario = mockXRScenarios.find(s => s.id === scenarioId);
    if (!scenario) {
      notFound();
    }
    return <XRScenarioPlayer scenario={scenario} />;
  }
  
  return <XRScenarioSelector />;
}


export default function XRPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <XRPageContent />
        </Suspense>
    )
}
