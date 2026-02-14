'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { mockUserStats } from "@/lib/data";
import { HelpCircle } from "lucide-react";

export function MoodCheck() {
    const { toast } = useToast();
    const [confidence, setConfidence] = useState(3);
    const [anxiety, setAnxiety] = useState(2);
    const [motivation, setMotivation] = useState(4);

    const handleSubmit = () => {
        // In a real app, this would be saved to Firestore.
        // For MVP, this placeholder heuristic updates a mock object.
        const confidenceScore = confidence * 20;
        const anxietyScore = (6 - anxiety) * 20; // Inverted
        const motivationScore = motivation * 20;
        
        mockUserStats.affectiveFilterIndex = Math.round((confidenceScore + anxietyScore + motivationScore) / 3);

        toast({
            title: "Mood Check Saved",
            description: "Your affective filter index has been updated.",
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    Affective Filter Check-in
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="max-w-xs">This is an MVP estimate of your emotional state towards learning, not a psychological diagnosis.</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </CardTitle>
                <CardDescription>How are you feeling about your learning today?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-3">
                    <Label>I feel confident speaking today. ({confidence})</Label>
                    <Slider defaultValue={[confidence]} max={5} min={1} step={1} onValueChange={(v) => setConfidence(v[0])} />
                </div>
                 <div className="space-y-3">
                    <Label>I feel anxious about making mistakes. ({anxiety})</Label>
                    <Slider defaultValue={[anxiety]} max={5} min={1} step={1} onValueChange={(v) => setAnxiety(v[0])} />
                </div>
                 <div className="space-y-3">
                    <Label>I feel motivated to learn. ({motivation})</Label>
                    <Slider defaultValue={[motivation]} max={5} min={1} step={1} onValueChange={(v) => setMotivation(v[0])} />
                </div>
                <Button onClick={handleSubmit}>Save Mood Check</Button>
            </CardContent>
        </Card>
    );
}
