'use server';

import {
  generateAIImplementationRoadmap,
  AIImplementationRoadmapInput,
} from '@/ai/flows/generate-ai-implementation-roadmap';

export async function submitRoadmapRequest(input: AIImplementationRoadmapInput) {
  try {
    const result = await generateAIImplementationRoadmap(input);
    return { data: result, error: null };
  } catch (error) {
    console.error('Error generating AI roadmap:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate roadmap: ${errorMessage}` };
  }
}
