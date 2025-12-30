import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockLessons } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import type { Lesson } from "@/lib/types";

const tracks = ["general", "business", "medical", "engineering", "media"] as const;

export default function LearnPage() {
  const lessonsByTrack: Record<typeof tracks[number], Lesson[]> = {
    general: [],
    business: [],
    medical: [],
    engineering: [],
    media: [],
  };

  mockLessons.forEach((lesson) => {
    lessonsByTrack[lesson.track].push(lesson);
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Language Lessons</h1>
        <p className="text-muted-foreground">Choose a track and start learning today.</p>
      </div>

      <div className="space-y-8">
        {tracks.map((track) => {
          const lessons = lessonsByTrack[track];
          if (lessons.length === 0) return null;

          return (
            <div key={track}>
              <h2 className="text-2xl font-semibold font-headline mb-4 capitalize">{track}</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {lessons.map((lesson) => (
                  <Card key={lesson.id}>
                    <CardHeader>
                      <CardTitle>{lesson.title}</CardTitle>
                      <CardDescription>Level {lesson.level}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 h-10">{lesson.description}</p>
                      <Button asChild className="w-full">
                        <Link href={`/dashboard/learn/${lesson.id}`}>
                          Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
