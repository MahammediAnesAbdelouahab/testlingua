import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCulturalCapsules } from "@/lib/data";

export default function CulturePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Cultural Capsules</h1>
        <p className="text-muted-foreground">Immerse yourself in different cultures.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCulturalCapsules.map((capsule) => (
          <Card key={capsule.id} className="overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src={capsule.mediaUrl}
                alt={capsule.title}
                fill
                className="object-cover"
                data-ai-hint={capsule.imageHint}
              />
            </div>
            <CardHeader>
              <CardTitle>{capsule.title}</CardTitle>
              <CardDescription>{capsule.region}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{capsule.shortText}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
