'use client';

import { useState, useRef, useEffect } from 'react';
import { notFound, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Mic, Loader2, AlertTriangle, Wand2, Star, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockUser, mockDailyPaths, mockMicroLessons } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { DailyPath, AnalyzeSpeechAndProvideFeedbackOutput } from '@/lib/types';
import { analyzePronunciation } from '@/app/actions/pronunciation';

function PronunciationChunk({ referenceText, onComplete }: { referenceText: string, onComplete: () => void }) {
    const [isRecording, setIsRecording] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AnalyzeSpeechAndProvideFeedbackOutput | null>(null);
    const [error, setError] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const { toast } = useToast();

    const handleStartRecording = async () => {
        setAnalysisResult(null);
        setError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = handleStopRecording;
            audioChunksRef.current = [];
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            toast({
                variant: "destructive",
                title: "Microphone Access Denied",
                description: "Please enable microphone permissions in your browser settings.",
            });
        }
    };

    const handleStopRecording = async () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
        setIsRecording(false);
        setIsAnalyzing(true);
        
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });

        // Convert Blob to Data URI
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
            const base64Audio = reader.result as string;
            try {
                const result = await analyzePronunciation({
                    audioDataUri: base64Audio,
                    targetSentence: referenceText,
                });
                setAnalysisResult(result);
                onComplete(); // Mark as completable
            } catch (e: any) {
                console.error(e);
                setError(e.message || "Failed to analyze pronunciation. Please try again.");
                toast({
                    variant: "destructive",
                    title: "Analysis Failed",
                    description: e.message || "An unknown error occurred.",
                });
            } finally {
                setIsAnalyzing(false);
            }
        };
    };

    return (
        <div className="flex w-full flex-col items-center gap-4 text-center">
            <p className="text-lg text-muted-foreground">Tap the mic and say:</p>
            <p className="text-2xl font-semibold font-headline">"{referenceText}"</p>
            
            <Button
                size="icon"
                className={cn("rounded-full h-20 w-20 transition-all", isRecording && "bg-red-500 hover:bg-red-600 scale-110")}
                onClick={isRecording ? () => mediaRecorderRef.current?.stop() : handleStartRecording}
                disabled={isAnalyzing}
            >
                {isAnalyzing ? <Loader2 className="h-8 w-8 animate-spin" /> : <Mic className="h-8 w-8" />}
                <span className="sr-only">{isRecording ? "Stop Recording" : "Start Recording"}</span>
            </Button>
            
            {error && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {analysisResult && (
                <Card className="w-full text-left">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">Feedback</CardTitle>
                        <CardDescription>{analysisResult.overallFeedback}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-around">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Your Score</p>
                                <p className="text-4xl font-bold text-primary">{analysisResult.score}</p>
                            </div>
                             <div className="text-center">
                                <p className="text-sm text-muted-foreground">Transcript</p>
                                <p className="font-mono text-sm p-2 bg-muted rounded-md">{analysisResult.transcript || "..."}</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-2">Word Analysis:</h4>
                            <div className="flex flex-wrap gap-x-2 gap-y-1">
                                {analysisResult.words.map((word, index) => (
                                    <span key={index} className={cn(
                                        "text-lg font-medium p-1 rounded-md",
                                        word.isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800 line-through"
                                    )}>
                                        {word.word}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}


export default function LessonPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const lessonId = params.lessonId as string;
  const pathDate = searchParams.get('path');

  // Find the daily path and the current lesson's index within it
  // This part now needs to adapt to AI-generated lessons, so we simplify.
  // We assume the lesson data is passed or fetched differently.
  const [lesson, setLesson] = useState<MicroLesson | null>(null);
  const [dailyPath, setDailyPath] = useState<DailyPath | null>(null);
  const [pathLessonIndex, setPathLessonIndex] = useState(0);

  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [hasRetried, setHasRetried] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [pronunciationChunkCompleted, setPronunciationChunkCompleted] = useState(false);

  useEffect(() => {
    // This is a simplified logic for the AI-powered flow.
    // In a real app, you'd fetch the lesson or have it in a state management library.
    const currentPath = mockDailyPaths.find(p => p.uid === mockUser.uid && p.date === pathDate);
    if (currentPath) {
        const foundLesson = mockMicroLessons.find(l => l.id === lessonId);
        const lessonIndex = currentPath.microLessonIds.indexOf(lessonId);
        
        if (foundLesson && lessonIndex !== -1) {
            setLesson(foundLesson);
            setDailyPath(currentPath);
            setPathLessonIndex(lessonIndex);
        }
    } else {
        // Fallback for AI generated lessons that aren't in mockDailyPaths
        const tempLesson: MicroLesson = {
            id: lessonId,
            cefrLevel: 'B1',
            dayOffset: 0,
            type: 'application',
            title: 'AI Generated Lesson',
            estimatedMinutes: 5,
            chunks: [{type: 'text', content: 'Loading lesson...'}] // Placeholder
        };
        // In a real app, you'd fetch the specific lesson content here
        // For now, we find it from the mock data as a fallback.
        const foundLesson = mockMicroLessons.find(l => l.id === lessonId);
        setLesson(foundLesson || tempLesson);
        // Create a dummy path
        setDailyPath({
            uid: mockUser.uid,
            date: pathDate!,
            cefrLevel: 'B1',
            dayOffset: mockUser.currentDayOffset || 0,
            microLessonIds: [lessonId],
            status: 'in_progress',
            currentLessonIndex: 0,
            createdAt: new Date(),
        });
        setPathLessonIndex(0);
    }
  }, [lessonId, pathDate]);


  if (!lesson || !dailyPath) {
    // You can show a loading skeleton here
    return <div>Loading...</div>;
  }

  const chunk = lesson.chunks[currentChunkIndex];
  const chunkProgress = ((currentChunkIndex + 1) / lesson.chunks.length) * 100;
  const isLastChunk = currentChunkIndex === lesson.chunks.length - 1;
  const isLastLessonInPath = pathLessonIndex === dailyPath.microLessonIds.length - 1;
  const nextLessonId = isLastLessonInPath ? null : dailyPath.microLessonIds[pathLessonIndex + 1];

  const handleNext = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setHasRetried(false);
    setPronunciationChunkCompleted(false);

    if (isLastChunk) {
        if(isLastLessonInPath) {
            setLessonCompleted(true);
        } else {
            window.location.href = `/dashboard/learn/${nextLessonId}?path=${pathDate}`;
        }
    } else {
      setCurrentChunkIndex(currentChunkIndex + 1);
    }
  };
  
  const handleRetry = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setHasRetried(true);
  }

  const handleOptionSelect = (option: string) => {
    if (selectedOption) return; // Prevent changing answer

    setSelectedOption(option);
    const correct = option === chunk.answer;
    setIsCorrect(correct);
    if (correct && !hasRetried) {
      setScore(score + 1);
    }
  };
  
  const canRetry = isCorrect === false && !hasRetried;
  const canContinue = 
    (chunk.type === 'text') ||
    (chunk.type === 'mcq' && isCorrect !== null && !canRetry) ||
    (chunk.type === 'pronunciation' && pronunciationChunkCompleted);


  if (lessonCompleted) {
     return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Daily Path Complete!</CardTitle>
                    <CardDescription>You finished all AI-generated lessons for today.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-lg">Great work! Come back tomorrow for a new set of challenges.</p>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" asChild>
                       <Link href="/dashboard/learn">Back to Learn</Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
     );
  }

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-4 space-y-3">
           <div className="space-y-1">
             <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Daily Path Progress</span>
                <span>Lesson {pathLessonIndex + 1} of {dailyPath.microLessonIds.length}</span>
            </div>
            <Progress value={((pathLessonIndex + 1) / dailyPath.microLessonIds.length) * 100} />
           </div>

            <div>
                <Link href="/dashboard/learn" className="text-sm text-muted-foreground hover:text-primary flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Daily Path
                </Link>
                <h1 className="text-3xl font-bold font-headline mt-2">{lesson.title}</h1>
                <Progress value={chunkProgress} className="mt-2 h-2" />
            </div>
        </div>


        <Card>
          <CardHeader>
            <CardDescription>
              {`Step ${currentChunkIndex + 1} of ${lesson.chunks.length}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[350px] flex items-center justify-center">
            {chunk.type === 'text' && <p className="text-lg leading-relaxed">{chunk.content}</p>}
            
            {chunk.type === 'pronunciation' && chunk.referenceText && <PronunciationChunk referenceText={chunk.referenceText} onComplete={() => setPronunciationChunkCompleted(true)} />}

            {chunk.type === 'mcq' && (
              <div className="w-full">
                <p className="text-lg mb-4">{chunk.content}</p>
                <div className="grid grid-cols-1 gap-2">
                  {chunk.options?.map((option, index) => {
                    const isSelected = selectedOption === option;
                    const showCorrect = isCorrect !== null && option === chunk.answer;
                    const showIncorrect = isSelected && isCorrect === false;

                    return (
                      <Button
                        key={index}
                        variant="outline"
                        size="lg"
                        className={cn(
                          'justify-start h-auto py-3 text-left',
                          showCorrect && 'border-green-500 bg-green-100 text-green-800 hover:bg-green-200',
                          showIncorrect && 'border-red-500 bg-red-100 text-red-800 hover:bg-red-200'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={selectedOption !== null}
                      >
                         <span className="flex-grow">{option}</span>
                         {showCorrect && <CheckCircle className="h-5 w-5 ml-2" />}
                         {showIncorrect && <XCircle className="h-5 w-5 ml-2" />}
                      </Button>
                    );
                  })}
                </div>
                { isCorrect === true && chunk.explanation && (
                    <Alert className="mt-4 border-green-500 bg-green-50 text-green-900">
                        <CheckCircle className="h-4 w-4 !text-green-500" />
                        <AlertTitle>Well done!</AlertTitle>
                        <AlertDescription>{chunk.explanation}</AlertDescription>
                    </Alert>
                )}
                { isCorrect === false && chunk.explanation && (
                    <Alert variant="destructive" className="mt-4">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>Not quite. The correct answer is: {chunk.answer}</AlertTitle>
                        <AlertDescription>{chunk.explanation}</AlertDescription>
                    </Alert>
                )}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex-col sm:flex-row gap-2">
            {canRetry && (
                <Button variant="secondary" onClick={handleRetry} className="w-full sm:w-auto">
                    Retry
                </Button>
            )}
            <Button
              className="w-full sm:flex-1"
              onClick={handleNext}
              disabled={!canContinue}
            >
              {isLastChunk ? (isLastLessonInPath ? 'Finish Daily Path' : 'Next Lesson') : 'Next Step'} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
