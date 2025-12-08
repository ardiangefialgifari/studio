'use server';
/**
 * @fileOverview Recommends car care services based on car model, mileage, and location.
 *
 * - recommendServices - A function that handles the service recommendation process.
 * - RecommendationInput - The input type for the recommendServices function.
 * - RecommendationOutput - The return type for the recommendServices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationInputSchema = z.object({
  carModel: z.string().describe('The model of the car.'),
  mileage: z.number().describe('The current mileage of the car.'),
  location: z.string().describe('The location of the car owner.'),
});
export type RecommendationInput = z.infer<typeof RecommendationInputSchema>;

const RecommendationOutputSchema = z.object({
  recommendedServices: z.array(z.string()).describe('A list of recommended car care services.'),
});
export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;

export async function recommendServices(input: RecommendationInput): Promise<RecommendationOutput> {
  return recommendServicesFlow(input);
}

const needsMaintenanceTool = ai.defineTool({
  name: 'needsMaintenance',
  description: 'Determine if a car requires a specific maintenance service based on its model, mileage, and the owner’s location.',
  inputSchema: z.object({
    carModel: z.string().describe('The model of the car.'),
    mileage: z.number().describe('The current mileage of the car.'),
    service: z.string().describe('The car care service to check for.'),
    location: z.string().describe('The location of the car owner.'),
  }),
  outputSchema: z.boolean(),
}, async (input) => {
  // Placeholder implementation: This would call an external API or database lookup to determine if the car needs the specified service.
  // In a real application, this would be replaced with actual logic.
  // This example checks for oil change every 5000 miles.
  if (input.service === 'Oil Change' && input.mileage % 5000 < 1000) { // More forgiving check
    return true;
  }
  // Add other simple rules for demonstration
  if (input.service === 'Tire Rotation' && input.mileage % 7500 < 1000) {
      return true;
  }
  if (input.service === 'Brake Inspection' && input.mileage % 15000 < 1000) {
      return true;
  }
  return false;
});

const recommendServicesFlow = ai.defineFlow(
  {
    name: 'recommendServicesFlow',
    inputSchema: RecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async (input) => {
    const response = await ai.generate({
      prompt: `Based on the car model: ${input.carModel}, mileage: ${input.mileage}, and location: ${input.location},
  recommend a list of car care services. Use the needsMaintenance tool to determine if a service is required.
  Return the recommendations as a list of strings in the format specified.

  Consider the following services:
  - Oil Change
  - Tire Rotation
  - Brake Inspection
  - Fluid Top-off
  - Air Filter Replacement`,
      tools: [needsMaintenanceTool],
      output: {
        schema: RecommendationOutputSchema,
      },
    });

    return response.output!;
  }
);
