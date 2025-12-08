import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { SERVICES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="container mx-auto p-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Our Services</h1>
        <p className="text-muted-foreground">Explore our range of premium car care solutions.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <Card key={service.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <service.icon className="w-10 h-10 text-primary" />
              <div>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription>${service.price}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
               <Button asChild className="w-full">
                <Link href="/booking">Book Now</Link>
               </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
