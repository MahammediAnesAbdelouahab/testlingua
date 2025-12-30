'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { mockUser } from '@/lib/data';
import { VrHeadset } from 'lucide-react';
import Link from 'next/link';

export default function XRPlaceholderPage() {
  const { toast } = useToast();
  const [wantsUpdates, setWantsUpdates] = useState(mockUser.wantsXrUpdates || false);

  const handleToggle = (checked: boolean) => {
    setWantsUpdates(checked);
    // In a real app, this would be an API call to update the user's preference.
    mockUser.wantsXrUpdates = checked;
    toast({
      title: 'Preference Updated',
      description: `You will ${checked ? 'now' : 'no longer'} receive updates about XR features.`,
    });
  };

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <div className="mx-auto bg-primary text-primary-foreground rounded-full h-20 w-20 flex items-center justify-center mb-4">
            <VrHeadset className="h-10 w-10" />
          </div>
          <CardTitle className="font-headline text-3xl">XR Culture Mode</CardTitle>
          <CardDescription className="text-lg text-primary">Coming Soon!</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">
            Get ready to step into a new dimension of language learning. Our upcoming XR (Extended Reality) mode will transport you to virtual environments where you can practice your English in realistic cultural scenarios.
          </p>
          <div className="text-left p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">What to Expect:</h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Practice ordering coffee in a virtual London café.</li>
                <li>Navigate a business meeting with colleagues in a simulated New York office.</li>
                <li>Interact with characters in immersive, culturally-rich settings.</li>
                <li>Receive real-time feedback on your language and cultural etiquette.</li>
            </ul>
          </div>
          <p className="text-muted-foreground">
            This feature will be compatible with leading VR headsets and smart glasses.
          </p>

          <div className="flex w-full items-center justify-center space-x-2 rounded-lg border p-4">
            <Label htmlFor="xr-updates-toggle" className="flex-grow text-left font-medium">Notify me when XR Mode is available</Label>
            <Switch 
                id="xr-updates-toggle" 
                checked={wantsUpdates}
                onCheckedChange={handleToggle}
            />
          </div>
        </CardContent>
         <CardContent>
            <Button asChild>
                <Link href="/dashboard/culture">Back to Cultural Capsules</Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
