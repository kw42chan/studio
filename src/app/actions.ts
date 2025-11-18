'use server';

import { z } from 'zod';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  companyName: z.string().optional(),
  questionOrRequest: z.string(),
  serviceInterest: z.string().optional(),
});

export type WebhookFormInput = z.infer<typeof formSchema>;

export async function submitRoadmapRequest(input: WebhookFormInput) {
  try {
    const webhookPromise = fetch('https://darwin1234.zeabur.app/webhook-test/9af7b14e-947f-41d2-9d1a-69806037dfff', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });

    const webhookResult = await webhookPromise;

    if (!webhookResult.ok) {
      console.error('Failed to send data to webhook:', webhookResult.statusText);
      return { data: null, error: `Webhook failed: ${webhookResult.statusText}` };
    }
    
    return { data: { success: true }, error: null };

  } catch (error) {
    console.error('Error in submitRoadmapRequest:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to process request: ${errorMessage}` };
  }
}
