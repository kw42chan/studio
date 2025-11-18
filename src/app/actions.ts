'use server';

import {
  generateAIImplementationRoadmap,
  AIImplementationRoadmapInput,
} from '@/ai/flows/generate-ai-implementation-roadmap';

export async function submitRoadmapRequest(input: AIImplementationRoadmapInput) {
  try {
    // We are kicking off both async operations at once.
    const roadmapPromise = generateAIImplementationRoadmap(input);
    const webhookPromise = fetch('https://darwin1234.zeabur.app/webhook-test/9af7b14e-947f-41d2-9d1a-69806037dfff', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });

    // We wait for both to complete.
    const [roadmapResult, webhookResult] = await Promise.all([roadmapPromise, webhookPromise]);

    if (!webhookResult.ok) {
      // If the webhook fails, we log it but don't block the user.
      console.error('Failed to send data to webhook:', webhookResult.statusText);
    }
    
    return { data: roadmapResult, error: null };

  } catch (error) {
    console.error('Error in submitRoadmapRequest:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to process request: ${errorMessage}` };
  }
}
