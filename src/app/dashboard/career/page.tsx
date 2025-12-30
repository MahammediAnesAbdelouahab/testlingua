import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CvForm } from "@/components/cv-form";
import { CheckCircle, Briefcase } from "lucide-react";

const careerTasks = [
    { title: "Complete Business English Track", completed: true },
    { title: "Improve your professional vocabulary", completed: false },
    { title: "Build and save your CV profile", completed: true },
    { title: "Earn a course certificate", completed: false },
];

export default function CareerPage() {
    const careerScore = careerTasks.filter(t => t.completed).length / careerTasks.length * 100;

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Career Mode</h1>
                <p className="text-muted-foreground">Level up your professional skills and build your CV.</p>
            </div>
            <Tabs defaultValue="cv-builder">
                <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                    <TabsTrigger value="cv-builder">CV Builder</TabsTrigger>
                    <TabsTrigger value="tasks">Career Tasks</TabsTrigger>
                </TabsList>
                <TabsContent value="cv-builder">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">CV Profile</CardTitle>
                            <CardDescription>
                                Create and manage your professional profile. Use the AI assistant to suggest a powerful headline.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CvForm />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="tasks">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Career-Focused Tasks</CardTitle>
                            <CardDescription>
                                Complete these tasks to boost your career score and unlock opportunities.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="p-4 border rounded-lg flex items-center gap-4">
                                <Briefcase className="h-8 w-8 text-primary"/>
                                <div>
                                    <h3 className="font-semibold">Career Score</h3>
                                    <p className="text-2xl font-bold">{careerScore}%</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                {careerTasks.map((task, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <CheckCircle className={task.completed ? "text-green-500" : "text-muted"} />
                                        <span className={task.completed ? "line-through text-muted-foreground" : ""}>
                                            {task.title}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
