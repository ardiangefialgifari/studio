"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { recommendServices, RecommendationOutput } from '@/ai/flows/ai-service-recommendation';
import { Wand2 } from 'lucide-react';

const formSchema = z.object({
  carModel: z.string().min(2, { message: 'Car model is required.' }),
  mileage: z.coerce.number().min(0, { message: 'Mileage must be a positive number.' }),
  location: z.string().min(2, { message: 'Location is required.' }),
});

export default function AiRecommendationForm() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<RecommendationOutput | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      carModel: '',
      mileage: 0,
      location: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    try {
      const response = await recommendServices(values);
      setResults(response);
      setIsDialogOpen(true);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      // Here you would use a toast to show an error message
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid md:grid-cols-3 gap-4">
            <FormField
              control={form.control}
              name="carModel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Car Model</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Toyota Camry" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mileage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mileage</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 50000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., San Francisco, CA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={loading} className="bg-accent text-accent-foreground hover:bg-accent/90">
            {loading ? 'Analyzing...' : <><Wand2 className="mr-2 h-4 w-4" /> Get Recommendations</>}
          </Button>
        </form>
      </Form>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI Service Recommendations</DialogTitle>
            <DialogDescription>
              Based on your car's details, here are our suggested services to keep it in top shape.
            </DialogDescription>
          </DialogHeader>
          {results?.recommendedServices.length ? (
            <ul className="list-disc pl-5 mt-4 space-y-2">
              {results.recommendedServices.map((service, index) => (
                <li key={index} className="font-medium">{service}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-center text-muted-foreground">No specific services recommended at this time. Your car seems to be in good shape!</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
