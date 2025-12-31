import type { MicroLesson } from './types';

// This is a simple in-memory cache for the duration of the client session.
// For a more persistent solution, you might use localStorage or a state management library.
let cachedPath: MicroLesson[] = [];

export function setCachedPath(lessons: MicroLesson[]) {
  cachedPath = lessons;
}

export function getCachedPath() {
  return cachedPath;
}

export function getCachedLesson(lessonId: string): MicroLesson | undefined {
  return cachedPath.find(lesson => lesson.id === lessonId);
}

export function clearCache() {
  cachedPath = [];
}
