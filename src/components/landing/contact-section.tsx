'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitRoadmapRequest } from '@/app/actions';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { GlowingEffect } from '@/components/ui/glowing-effect';

const formSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters.'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  companyName: z.string().optional(),
  questionOrRequest: z
    .string()
    .min(10, 'Please provide more details (at least 10 characters).'),
  serviceInterest: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function ContactSection() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [roadmap, setRoadmap] = React.useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      companyName: '',
      questionOrRequest: '',
      serviceInterest: 'Free Roadmap',
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setRoadmap(null);

    const result = await submitRoadmapRequest({
      ...values,
      name: `${values.firstName} ${values.lastName}`,
    });

    setIsLoading(false);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Roadmap',
        description: result.error,
      });
    } else if (result.data) {
      setRoadmap(result.data.roadmap);
      form.reset();
    }
  }

  return (
    <>
      <section id="get-roadmap" className="w-full py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              Have Questions or Ready for Your Roadmap?
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Fill out the form below to receive your complimentary AI
              Implementation Roadmap or to ask our experts anything about AI
              automation.
            </p>
          </div>

          <div className="relative mx-auto mt-12 max-w-xl rounded-2xl border border-border/20 bg-background p-6 shadow-lg sm:p-8">
            <GlowingEffect
              glow={true}
              spread={30}
              blur={1}
              borderWidth={2}
              disabled={false}
            />
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your First Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Last Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Company, Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="serviceInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Which service are you most interested in?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Free Roadmap">Free Roadmap</SelectItem>
                          <SelectItem value="Custom Strategy Consultation">Custom Strategy Consultation</SelectItem>
                          <SelectItem value="Process Automation Audit">Process Automation Audit</SelectItem>
                          <SelectItem value="General AI Advice">General AI Advice</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="questionOrRequest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Question or Request</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="What specific challenges are you facing with AI automation or business processes?"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-col items-center">
                  <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="mr-2 h-4 w-4" />
                    )}
                    {isLoading ? 'Generating...' : 'Get My Free Roadmap'}
                  </Button>
                   <p className="mt-4 text-xs text-muted-foreground">
                    We respect your privacy. Your information will not be shared.
                  </p>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </section>

      <Dialog open={!!roadmap} onOpenChange={() => setRoadmap(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              Your Personalized AI Implementation Roadmap
            </DialogTitle>
            <DialogDescription>
              Here are the expert-recommended next steps for your AI journey.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[60vh] mt-4 rounded-md border p-4">
            <pre className="whitespace-pre-wrap text-sm font-sans">
              {roadmap}
            </pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
