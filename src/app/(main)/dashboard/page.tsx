import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AiRecommendationForm from '@/components/ai-recommendation-form';

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-0">
      <div className="grid gap-8">
        <Card className="bg-primary text-primary-foreground shadow-lg">
          <CardHeader>
            <CardTitle>Welcome to Your AutoSpa Garage</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Get personalized service recommendations, manage your appointments, and keep your vehicle in pristine condition. Start by telling us about your car below.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>AI Service Advisor</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Not sure what your car needs? Let our AI-powered advisor recommend the best services based on your car's model, mileage, and your location.
            </p>
            <AiRecommendationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
