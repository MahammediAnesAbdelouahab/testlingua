import { GraduationCap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TeachPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
            <GraduationCap className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl">Teacher Suite</CardTitle>
          <CardDescription className="text-lg">Coming Soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We are building a dedicated space for teachers to create lessons, manage students, and share their expertise. Stay tuned for updates!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
