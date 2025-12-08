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
  mileage: z.coerce.number().describe('The current mileage of the car.'),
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
  // This is a placeholder. In a real app, this would check a database or external API.
  // The logic here is simplified for demonstration.
  const { service, mileage } = input;
  if (service.toLowerCase().includes('oil change') && mileage > 30000 && mileage % 7500 < 1000) {
    return true;
  }
  if (service.toLowerCase().includes('tire rotation') && mileage > 10000 && mileage % 10000 < 1500) {
    return true;
  }
  if (service.toLowerCase().includes('brake inspection') && mileage > 20000 && mileage % 20000 < 2000) {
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
    });

    // Extract the final model response after tool calls and convert to the target schema.
    const finalResponse = await response.as(RecommendationOutputSchema);
    return finalResponse;
  }
);
