'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { mockCulturalCapsules, mockCultureProgress } from '@/lib/culture-data';
import type { CulturalCapsule } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArrowRight, Search, VrHeadset } from 'lucide-react';

const regions = ['All', 'UK', 'USA', 'Australia', 'Canada', 'Global'] as const;
type Region = typeof regions[number];

export default function CulturePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<Region>('All');

  const getCapsuleProgress = (capsuleId: string) => {
    return mockCultureProgress.find(p => p.capsuleId === capsuleId);
  }

  const filteredCapsules = mockCulturalCapsules.filter(capsule => {
    const matchesRegion = selectedRegion === 'All' || capsule.region === selectedRegion;
    const matchesSearch =
      searchTerm.trim() === '' ||
      capsule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      capsule.shortText.toLowerCase().includes(searchTerm.toLowerCase()) ||
      capsule.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Cultural Capsules</h1>
        <p className="text-muted-foreground">Immerse yourself in different English-speaking cultures.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="font-headline">Explore Capsules</CardTitle>
                <CardDescription>Browse our library of cultural insights and practical norms.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Button disabled>Currently Exploring</Button>
              </CardContent>
          </Card>
          <Card className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><VrHeadset/> XR Culture Mode</CardTitle>
                <CardDescription>Step into immersive virtual reality cultural scenarios. Coming soon!</CardDescription>
              </CardHeader>
               <CardContent>
                  <Button asChild variant="secondary">
                    <Link href="/dashboard/culture/xr">Learn More <ArrowRight className="ml-2 h-4 w-4"/></Link>
                  </Button>
              </CardContent>
          </Card>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search capsules by title, tag, or content..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
            {regions.map(region => (
                <Button 
                  key={region}
                  variant={selectedRegion === region ? 'default' : 'outline'}
                  onClick={() => setSelectedRegion(region)}
                  size="sm"
                >
                    {region}
                </Button>
            ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCapsules.map((capsule) => {
          const progress = getCapsuleProgress(capsule.id);
          return (
            <Link key={capsule.id} href={`/dashboard/culture/${capsule.id}`} className="block">
              <Card className="overflow-hidden h-full hover:border-primary transition-colors">
                <div className="relative h-48 w-full">
                  <Image
                    src={capsule.mediaUrl}
                    alt={capsule.title}
                    fill
                    className="object-cover"
                    data-ai-hint={capsule.imageHint}
                  />
                  {progress && (
                    <Badge className={cn("absolute top-2 right-2", progress.status === 'completed' ? 'bg-green-500' : 'bg-blue-500')}>
                      {progress.status.charAt(0).toUpperCase() + progress.status.slice(1)}
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle>{capsule.title}</CardTitle>
                  <CardDescription>{capsule.region}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{capsule.shortText}</p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
      {filteredCapsules.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
            <p>No cultural capsules match your search.</p>
            <p className="text-sm">Try adjusting your filters or search term.</p>
        </div>
      )}
    </div>
  );
}
