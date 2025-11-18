'use server';

/**
 * @fileOverview Generates a personalized AI implementation roadmap based on user input.
 *
 * - generateAIImplementationRoadmap - A function that generates the roadmap.
 * - AIImplementationRoadmapInput - The input type for the function.
 * - AIImplementationRoadmapOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const AIImplementationRoadmapInputSchema = z.object({
  name: z.string().describe('Your name.'),
  email: z.string().email().describe('Your email address.'),
  companyName: z.string().optional().describe('Your company name (optional).'),
  questionOrRequest: z
    .string()
    .describe(
      'Your specific challenges with AI automation or business processes.'
    ),
  serviceInterest: z
    .string()
    .optional()
    .describe('The service you are most interested in.'),
});

export type AIImplementationRoadmapInput = z.infer<
  typeof AIImplementationRoadmapInputSchema
>;

const AIImplementationRoadmapOutputSchema = z.object({
  roadmap: z.string().describe('The generated AI implementation roadmap.'),
});

export type AIImplementationRoadmapOutput = z.infer<
  typeof AIImplementationRoadmapOutputSchema
>;

export async function generateAIImplementationRoadmap(
  input: AIImplementationRoadmapInput
): Promise<AIImplementationRoadmapOutput> {
  return generateAIImplementationRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiImplementationRoadmapPrompt',
  input: {schema: AIImplementationRoadmapInputSchema},
  output: {schema: AIImplementationRoadmapOutputSchema},
  prompt: `You are an AI consultant who generates AI implementation roadmaps for businesses.

  Based on the following information provided by the user, generate a personalized AI implementation roadmap that addresses their specific challenges and interests.

  Name: {{{name}}}
  Email: {{{email}}}
  Company Name: {{{companyName}}}
  Question or Request: {{{questionOrRequest}}}
  Service Interest: {{{serviceInterest}}}

  The roadmap should be clear, concise, and actionable, providing specific steps and recommendations for the user to follow.
  Focus on practical, business-driven automation solutions that align with the user's needs and goals.
  The roadmap should be formatted in markdown.
  Do not include any introductory or concluding remarks. Just the roadmap.
  `,
});

const generateAIImplementationRoadmapFlow = ai.defineFlow(
  {
    name: 'generateAIImplementationRoadmapFlow',
    inputSchema: AIImplementationRoadmapInputSchema,
    outputSchema: AIImplementationRoadmapOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt: `You are an AI consultant who generates AI implementation roadmaps for businesses.

  Based on the following information provided by the user, generate a personalized AI implementation roadmap that addresses their specific challenges and interests.

  Name: ${input.name}
  Email: ${input.email}
  Company Name: ${input.companyName || 'N/A'}
  Question or Request: ${input.questionOrRequest}
  Service Interest: ${input.serviceInterest || 'N/A'}

  The roadmap should be clear, concise, and actionable, providing specific steps and recommendations for the user to follow.
  Focus on practical, business-driven automation solutions that align with the user's needs and goals.
  The roadmap should be formatted in markdown.
  Do not include any introductory or concluding remarks. Just the roadmap.
  `,
      output: {
        schema: AIImplementationRoadmapOutputSchema,
      },
    });
    return output!;
  }
);
