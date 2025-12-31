'use client';

import { useForm, useFieldArray, type Control, type UseFormRegister } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { mockCvProfile } from '@/lib/data';
import { PlusCircle, Trash2, Wand2, Download } from 'lucide-react';
import { suggestCvHeadline } from '@/ai/flows/cv-headline-suggestion';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { generateAndDownloadDoc } from '@/lib/cv-exporter';

const educationSchema = z.object({
    school: z.string().min(1, 'School name is required'),
    degree: z.string().min(1, 'Degree is required'),
    startYear: z.coerce.number().min(1950, 'Invalid year'),
    endYear: z.coerce.number().min(1950, 'Invalid year'),
});

const experienceSchema = z.object({
    company: z.string().min(1, 'Company name is required'),
    role: z.string().min(1, 'Role is required'),
    start: z.string().min(1, 'Start date is required'),
    end: z.string().min(1, 'End date is required'),
    bullets: z.array(z.object({ value: z.string().min(1, 'Bullet point cannot be empty')})),
});

const cvProfileSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  headline: z.string().min(1, 'Headline is required'),
  summary: z.string().min(10, 'Summary must be at least 10 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  location: z.string().optional(),
  skills: z.array(z.object({ value: z.string().min(1, 'Skill cannot be empty') })),
  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
});

type CvProfileFormValues = z.infer<typeof cvProfileSchema>;

// New sub-component to handle nested field array for experience bullets
function ExperienceField({ control, index, removeExp }: { control: Control<CvProfileFormValues>, index: number, removeExp: (index: number) => void }) {
  const { fields: bulletFields, append: appendBullet, remove: removeBullet } = useFieldArray({
    control,
    name: `experience.${index}.bullets`
  });

  return (
    <div className="p-4 border rounded-lg space-y-4 relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField control={control} name={`experience.${index}.company`} render={({ field }) => (<FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} placeholder="Company Name"/></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name={`experience.${index}.role`} render={({ field }) => (<FormItem><FormLabel>Role</FormLabel><FormControl><Input {...field} placeholder="e.g. Software Engineer"/></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name={`experience.${index}.start`} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input {...field} placeholder="e.g. Jan 2022"/></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name={`experience.${index}.end`} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input {...field} placeholder="e.g. Present"/></FormControl><FormMessage /></FormItem>)} />
      </div>
      <div className="space-y-2">
        <FormLabel>Key Responsibilities</FormLabel>
        {bulletFields.map((bulletField, bulletIndex) => (
          <FormField
            key={bulletField.id}
            control={control}
            name={`experience.${index}.bullets.${bulletIndex}.value`}
            render={({ field }) => (
              <FormItem className="flex items-center gap-2">
                <FormControl>
                  <Input {...field} placeholder="e.g. Developed a new feature..."/>
                </FormControl>
                <Button type="button" variant="ghost" size="icon" onClick={() => removeBullet(bulletIndex)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </FormItem>
            )}
          />
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => appendBullet({ value: '' })}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Responsibility
        </Button>
      </div>
      <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExp(index)}>
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  );
}

export function CvForm() {
  const { toast } = useToast();
  const [isSuggesting, setIsSuggesting] = useState(false);

  const form = useForm<CvProfileFormValues>({
    resolver: zodResolver(cvProfileSchema),
    defaultValues: mockCvProfile,
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control: form.control, name: 'skills' });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control: form.control, name: 'education' });
  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control: form.control, name: 'experience' });

  async function handleSuggestHeadline() {
    setIsSuggesting(true);
    try {
      const { headline, experience } = form.getValues();
      const expText = experience.map(e => `${e.role} at ${e.company}`).join(', ');
      const result = await suggestCvHeadline({ jobTitle: headline, experience: expText });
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

  function handleExport() {
    const data = form.getValues();
    generateAndDownloadDoc(data);
    toast({
        title: "Exporting CV",
        description: "Your CV is being generated and will be downloaded shortly."
    });
  }

  function onSubmit(data: CvProfileFormValues) {
    console.log(data);
    toast({
      title: 'Profile Saved!',
      description: 'Your CV profile has been successfully updated.',
    });
  }

  const renderSimpleFieldArray = (
    fields: Record<"id", string>[],
    append: (obj: { value: string }) => void,
    remove: (index: number) => void,
    name: 'skills',
    label: string
  ) => (
    <FormItem>
        <FormLabel>{label}</FormLabel>
        <div className="space-y-2">
        {fields.map((field, index) => (
            <FormField
            key={field.id}
            control={form.control}
            name={`${name}.${index}.value`}
            render={({ field }) => (
                <FormItem className="flex items-center gap-2">
                <FormControl>
                    <Input {...field} placeholder={`e.g. ${label.slice(0, -1)}`} />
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
            Add {label.slice(0, -1)}
        </Button>
        </div>
    </FormItem>
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField name="fullName" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="email" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} type="email" /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="phone" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Phone (Optional)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="location" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Location (Optional)</FormLabel><FormControl><Input {...field} placeholder="e.g. London, UK" /></FormControl><FormMessage /></FormItem>
            )} />
        </div>

        <FormField name="headline" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Headline</FormLabel>
            <div className="flex gap-2">
              <FormControl><Input {...field} placeholder="e.g. Results-driven Marketing Manager"/></FormControl>
              <Button type="button" variant="outline" onClick={handleSuggestHeadline} disabled={isSuggesting}>
                <Wand2 className="mr-2 h-4 w-4" />
                {isSuggesting ? 'Thinking...' : 'Suggest'}
              </Button>
            </div>
            <FormDescription>Your professional title or a short, impactful summary.</FormDescription>
            <FormMessage />
          </FormItem>
        )} />

        <FormField name="summary" control={form.control} render={({ field }) => (
          <FormItem><FormLabel>Professional Summary</FormLabel><FormControl><Textarea {...field} rows={5} placeholder="Write a 2-4 sentence summary of your career and skills."/></FormControl><FormMessage /></FormItem>
        )} />
        
        {renderSimpleFieldArray(skillFields, appendSkill, removeSkill, 'skills', 'Skills')}

        <Separator />

        {/* Education Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Education</h3>
          {eduFields.map((field, index) => (
            <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name={`education.${index}.school`} render={({ field }) => (<FormItem><FormLabel>School</FormLabel><FormControl><Input {...field} placeholder="University Name"/></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (<FormItem><FormLabel>Degree</FormLabel><FormControl><Input {...field} placeholder="e.g. B.S. in Computer Science"/></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name={`education.${index}.startYear`} render={({ field }) => (<FormItem><FormLabel>Start Year</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name={`education.${index}.endYear`} render={({ field }) => (<FormItem><FormLabel>End Year</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
              </div>
              <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEdu(index)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => appendEdu({ school: '', degree: '', startYear: new Date().getFullYear(), endYear: new Date().getFullYear() })}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Education
          </Button>
        </div>

        <Separator />

        {/* Experience Section */}
         <div className="space-y-4">
          <h3 className="text-lg font-medium">Experience</h3>
          {expFields.map((field, index) => (
            <ExperienceField key={field.id} control={form.control} index={index} removeExp={removeExp} />
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => appendExp({ company: '', role: '', start: '', end: '', bullets: [{ value: '' }] })}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
          </Button>
        </div>


        <div className="flex gap-4">
            <Button type="submit">Save Profile</Button>
            <Button type="button" variant="secondary" onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                Export as .docx
            </Button>
        </div>
      </form>
    </Form>
  );
}
