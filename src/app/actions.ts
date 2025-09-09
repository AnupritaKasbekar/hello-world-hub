'use server';

import { generateCustomGreeting } from '@/ai/flows/generate-custom-greeting';

export async function getGreeting(style: string): Promise<string> {
  if (!style) {
    throw new Error('Please select a style.');
  }

  try {
    const result = await generateCustomGreeting({ style });
    return result.greeting;
  } catch (error) {
    console.error('Error generating greeting:', error);
    throw new Error("Sorry, we couldn't generate a greeting. Please try again.");
  }
}
