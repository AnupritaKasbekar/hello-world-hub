'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating custom greeting messages based on a selected style.
 *
 * It includes:
 * - `generateCustomGreeting`: An async function that takes a style as input and returns a customized greeting message.
 * - `GenerateCustomGreetingInput`: The input type for the `generateCustomGreeting` function, which is a string representing the desired style.
 * - `GenerateCustomGreetingOutput`: The output type for the `generateCustomGreeting` function, which is a string containing the generated greeting message.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCustomGreetingInputSchema = z.object({
  style: z
    .string()
    .describe("The style of the greeting message (e.g., 'modern', 'playful', 'formal')."),
});
export type GenerateCustomGreetingInput = z.infer<typeof GenerateCustomGreetingInputSchema>;

const GenerateCustomGreetingOutputSchema = z.object({
  greeting: z.string().describe('The customized greeting message.'),
});
export type GenerateCustomGreetingOutput = z.infer<typeof GenerateCustomGreetingOutputSchema>;

export async function generateCustomGreeting(input: GenerateCustomGreetingInput): Promise<GenerateCustomGreetingOutput> {
  return generateCustomGreetingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomGreetingPrompt',
  input: {schema: GenerateCustomGreetingInputSchema},
  output: {schema: GenerateCustomGreetingOutputSchema},
  prompt: `Generate a greeting message with a {{{style}}} style. The message should be appropriate for general use.`,
});

const generateCustomGreetingFlow = ai.defineFlow(
  {
    name: 'generateCustomGreetingFlow',
    inputSchema: GenerateCustomGreetingInputSchema,
    outputSchema: GenerateCustomGreetingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
