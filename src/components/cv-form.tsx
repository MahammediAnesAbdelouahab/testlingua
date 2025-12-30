'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { mockCvProfile } from '@/lib/data';
import { PlusCircle, Trash2, Wand2 } from 'lucide-react';
import { suggestCvHeadline } from '@/ai/flows/cv-headline-suggestion';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const cvProfileSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  headline: z.string().min(1, 'Headline is required'),
  summary: z.string().min(10, 'Summary must be at least 10 characters'),
  skills: z.array(z.object({ value: z.string().min(1, 'Skill cannot be empty') })),
  education: z.array(z.object({ value: z.string().min(1, 'Education entry cannot be empty') })),
  experience: z.array(z.object({ value: z.string().min(1, 'Experience entry cannot be empty') })),
});

type CvProfileFormValues = z.infer<typeof cvProfileSchema>;

export function CvForm() {
  const { toast } = useToast();
  const [isSuggesting, setIsSuggesting] = useState(false);

  const form = useForm<CvProfileFormValues>({
    resolver: zodResolver(cvProfileSchema),
    defaultValues: {
      ...mockCvProfile,
      skills: mockCvProfile.skills.map(s => ({ value: s })),
      education: mockCvProfile.education.map(e => ({ value: e })),
      experience: mockCvProfile.experience.map(e => ({ value: e })),
    },
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control: form.control, name: 'skills' });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control: form.control, name: 'education' });
  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control: form.control, name: 'experience' });

  async function handleSuggestHeadline() {
    setIsSuggesting(true);
    try {
      const { headline, experience } = form.getValues();
      const result = await suggestCvHeadline({ jobTitle: headline, experience: experience.map(e => e.value).join(', ') });
      if (result.headline) {
        form.setValue('headline', result.headline, { shouldValidate: true });
        toast({ title: 'Headline Suggested', description: 'AI has updated your headline.' });
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not suggest a headline.' });
    } finally {
      setIsSuggesting(false);
    }
  }

  function onSubmit(data: CvProfileFormValues) {
    console.log(data);
    toast({
      title: 'Profile Saved!',
      description: 'Your CV profile has been successfully updated.',
    });
  }

  const renderFieldArray = (
    fields: Record<"id", string>[],
    append: (obj: { value: string }) => void,
    remove: (index: number) => void,
    name: string
  ) => (
    <div className="space-y-2">
      {fields.map((field, index) => (
        <FormField
          key={field.id}
          control={form.control}
          name={`${name}.${index}.value` as any}
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormControl>
                <Input {...field} />
              </FormControl>
              <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => append({ value: '' })}>
        <PlusCircle className="mr-2 h-4 w-4" />
        Add {name.slice(0, -1)}
      </Button>
    </div>
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField name="fullName" control={form.control} render={({ field }) => (
          <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
        )} />

        <FormField name="headline" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Headline</FormLabel>
            <div className="flex gap-2">
              <FormControl><Input {...field} /></FormControl>
              <Button type="button" variant="outline" onClick={handleSuggestHeadline} disabled={isSuggesting}>
                <Wand2 className="mr-2 h-4 w-4" />
                {isSuggesting ? 'Thinking...' : 'Suggest'}
              </Button>
            </div>
            <FormMessage />
          </FormItem>
        )} />

        <FormField name="summary" control={form.control} render={({ field }) => (
          <FormItem><FormLabel>Summary</FormLabel><FormControl><Textarea {...field} rows={5} /></FormControl><FormMessage /></FormItem>
        )} />
        
        <FormItem><FormLabel>Skills</FormLabel>{renderFieldArray(skillFields, appendSkill, removeSkill, 'skills')}</FormItem>
        <FormItem><FormLabel>Education</FormLabel>{renderFieldArray(eduFields, appendEdu, removeEdu, 'education')}</FormItem>
        <FormItem><FormLabel>Experience</FormLabel>{renderFieldArray(expFields, appendExp, removeExp, 'experience')}</FormItem>

        <Button type="submit">Save Profile</Button>
      </form>
    </Form>
  );
}
