'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitToWebhook } from '@/app/actions';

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
import { GlowingEffect } from '@/components/ui/glowing-effect';

const formSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters.'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  companyName: z.string().optional(),
  prompt: z
    .string()
    .min(10, 'Please provide more details (at least 10 characters).'),
});

type FormData = z.infer<typeof formSchema>;

export function ContactSection() {
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      companyName: '',
      prompt: '',
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);

    try {
      const result = await submitToWebhook(values);

      if (!result) {
        toast({
          variant: 'destructive',
          title: 'An Unexpected Error Occurred',
          description: 'The server did not respond. Please try again later.',
        });
        return;
      }

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Submission Failed',
          description: result.error,
        });
      } else if (result.data?.success) {
        toast({
          title: 'Submission Successful!',
          description: "We've received your request.",
        });
        form.reset();
      } else {
        toast({
          variant: 'destructive',
          title: 'An Unexpected Error Occurred',
          description: 'The server returned an unexpected response. Please try again later.',
        });
      }
    } catch (error) {
      console.error('Error in onSubmit:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'An Unexpected Error Occurred',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <section id="get-roadmap" className="w-full py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              Get Your Free AI Implementation Guide
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Fill out the form below to receive your complimentary AI
              Implementation Guide.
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
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prompt</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe what you want the AI to do..."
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
                    {isLoading ? 'Submitting...' : 'Get your free AI implementation guide'}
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
    </>
  );
}
