
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ArrowLeft, PlusCircle, Trash2, Upload, Video, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { addMockCapsule } from '@/lib/culture-data';
import type { CulturalCapsule } from '@/lib/types';


const formSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters.' }),
  region: z.string().min(2, { message: 'Region is required.' }),
  shortText: z.string().min(20, { message: 'Short description must be at least 20 characters.' }),
  longText: z.string().min(50, { message: 'Main content must be at least 50 characters.' }),
  tags: z.array(z.object({ value: z.string().min(1, 'Tag cannot be empty') })),
  media: z.instanceof(File).nullable(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CreateCapsulePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const [fileName, setFileName] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { 
        title: '', 
        region: '', 
        shortText: '', 
        longText: '', 
        tags: [{value: 'custom'}],
        media: null,
    },
  });
  
  const { fields: tagFields, append: appendTag, remove: removeTag } = useFieldArray({
    control: form.control,
    name: "tags"
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);

    const newId = values.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
    let videoUrl = undefined;
    let imageUrl = 'https://picsum.photos/seed/new-capsule/600/400'; // Default placeholder
    let mediaType: 'image' | 'video' = 'image';

    if (values.media) {
        if (values.media.type.startsWith('video/')) {
            mediaType = 'video';
            videoUrl = URL.createObjectURL(values.media);
            // In a real app, you might generate a thumbnail here.
            // For now, we'll use a generic video placeholder for the list view image.
            imageUrl = 'https://picsum.photos/seed/new-video-thumb/600/400';
        } else if (values.media.type.startsWith('image/')) {
            mediaType = 'image';
            imageUrl = URL.createObjectURL(values.media);
        }
    }
    
    const newCapsule: CulturalCapsule = {
        id: newId,
        title: values.title,
        region: values.region,
        shortText: values.shortText,
        longText: values.longText,
        tags: values.tags.map(t => t.value),
        mediaType: mediaType,
        imageUrl: imageUrl,
        videoUrl: videoUrl,
        imageHint: values.tags[0]?.value || 'custom content',
    };

    // Simulate saving
    addMockCapsule(newCapsule);
    
    toast({
      title: 'Capsule Created!',
      description: 'Your new cultural capsule has been added.',
    });
    
    // Redirect to the newly created capsule
    router.push(`/dashboard/culture/${newId}`);

    setIsSubmitting(false);
  }

  return (
    <div className="space-y-6">
        <div>
            <Button variant="ghost" asChild>
                <Link href="/dashboard/teach">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to LinguaTeach Suite
                </Link>
            </Button>
            <h1 className="text-3xl font-bold font-headline mt-2 flex items-center gap-2"><PlusCircle /> Create a new Cultural Capsule</h1>
            <p className="text-muted-foreground">Fill out the form below to add a new lesson to the LinguaCulture module.</p>
        </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Capsule Details</CardTitle>
                    <CardDescription>Provide the core information for your new capsule.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl><Input placeholder="e.g., 'The American Diner Experience'" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="region"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Region</FormLabel>
                                <FormControl><Input placeholder="e.g., 'USA', 'UK', 'Australia'" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="shortText"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Short Description</FormLabel>
                                <FormControl><Textarea placeholder="A one-sentence summary that appears on the capsule card." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="longText"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Main Content (HTML supported)</FormLabel>
                                <FormControl><Textarea placeholder="The main text of the lesson. You can use <p> and <ul> tags for formatting." rows={10} {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Media and Tags</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="media"
                        render={({ field: { onChange, value, ...rest } }) => (
                            <FormItem>
                                <FormLabel>Upload Video or Image (Optional)</FormLabel>
                                <FormControl>
                                    <Input 
                                        type="file" 
                                        accept="video/mp4,video/webm,image/jpeg,image/png,image/gif"
                                        onChange={e => {
                                            const file = e.target.files?.[0] || null;
                                            onChange(file);
                                            setFileName(file?.name || null);
                                        }}
                                        {...rest} 
                                        className="hidden"
                                        id="media-upload"
                                    />
                                </FormControl>
                                <label htmlFor="media-upload" className="cursor-pointer">
                                    <Card className="border-2 border-dashed hover:border-primary transition-colors">
                                        <CardContent className="p-6 text-center">
                                            {fileName ? (
                                                <div className="flex items-center justify-center gap-2 text-green-600">
                                                    {value?.type.startsWith('video/') ? <Video /> : <ImageIcon />}
                                                    <p>{fileName}</p>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                                                    <Upload />
                                                    <p>Click to upload a file</p>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                </label>
                                <FormDescription>Upload a video (MP4, WebM) or an image (JPG, PNG).</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <div className="space-y-2">
                        <Label>Tags</Label>
                        {tagFields.map((field, index) => (
                            <FormField
                                key={field.id}
                                control={form.control}
                                name={`tags.${index}.value`}
                                render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Input {...field} placeholder="e.g., 'food', 'etiquette'" />
                                    </FormControl>
                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeTag(index)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </FormItem>
                                )}
                            />
                        ))}
                         <Button type="button" variant="outline" size="sm" onClick={() => appendTag({ value: '' })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Tag
                        </Button>
                    </div>

                </CardContent>
            </Card>

            <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Creating...' : 'Create Capsule'}
            </Button>
        </form>
      </Form>
    </div>
  );
}
