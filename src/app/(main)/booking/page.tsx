"use client";

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SERVICES } from '@/lib/data';
import type { Service } from '@/lib/types';
import { CheckCircle, Clock, Calendar as CalendarIcon, Car, Check } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const { toast } = useToast();

  const handleServiceToggle = (service: Service, checked: boolean) => {
    setSelectedServices(prev =>
      checked ? [...prev, service] : prev.filter(s => s.id !== service.id)
    );
  };
  
  const totalPrice = selectedServices.reduce((sum, service) => sum + service.price, 0);
  const totalDuration = selectedServices.reduce((sum, service) => sum + service.duration, 0);

  const handleBooking = () => {
    // In a real app, this would submit to a backend
    console.log({
      services: selectedServices.map(s => s.id),
      date: selectedDate,
      time: selectedTime,
      totalPrice,
    });

    toast({
      title: "Appointment Booked!",
      description: "We've confirmed your appointment. See you soon!",
      variant: "default"
    });

    // Reset state
    setStep(1);
    setSelectedServices([]);
    setSelectedDate(new Date());
    setSelectedTime(undefined);
  }

  const renderStep = () => {
    switch (step) {
      case 1: // Select Services
        return (
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Select Services</CardTitle>
              <CardDescription>Choose one or more services for your vehicle.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {SERVICES.map(service => (
                <div key={service.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={service.id}
                    onCheckedChange={(checked) => handleServiceToggle(service, !!checked)}
                    checked={selectedServices.some(s => s.id === service.id)}
                  />
                  <label
                    htmlFor={service.id}
                    className="flex-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {service.name} - <span className="text-muted-foreground">${service.price}</span>
                  </label>
                </div>
              ))}
            </CardContent>
          </Card>
        );
      case 2: // Select Date & Time
        return (
          <Card>
            <CardHeader>
              <CardTitle>Step 2: Schedule Your Appointment</CardTitle>
              <CardDescription>Pick a convenient date and time.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-medium mb-4 text-center">Select a Date</h3>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                />
              </div>
              <div>
                <h3 className="font-medium mb-4 text-center">Select a Time</h3>
                <RadioGroup value={selectedTime} onValueChange={setSelectedTime} className="grid grid-cols-2 gap-4">
                  {timeSlots.map(time => (
                    <div key={time}>
                      <RadioGroupItem value={time} id={time} className="sr-only" />
                      <Label htmlFor={time} className="flex items-center justify-center p-4 rounded-md border-2 border-muted bg-popover hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                        {time}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        );
      case 3: // Confirmation
        return (
          <Card>
            <CardHeader>
              <CardTitle>Step 3: Confirm Your Booking</CardTitle>
              <CardDescription>Please review your appointment details below.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-4 border rounded-lg space-y-4 bg-muted/50">
                    <h4 className="font-semibold">Summary</h4>
                    <div className="flex items-start space-x-3">
                      <Car className="h-5 w-5 mt-1 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Services</p>
                        <ul className="list-disc pl-5 text-muted-foreground">
                            {selectedServices.map(s => <li key={s.id}>{s.name}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Date</p>
                        <p className="text-muted-foreground">{selectedDate?.toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Time</p>
                        <p className="text-muted-foreground">{selectedTime}</p>
                      </div>
                    </div>
                </div>
                 <div className="p-4 border rounded-lg space-y-2 bg-background">
                    <div className="flex justify-between text-sm">
                        <span>Total Duration:</span>
                        <span className="font-medium">{Math.floor(totalDuration/60)}h {totalDuration % 60}m</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                        <span>Total Price:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-0">
        <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline tracking-tight">Book an Appointment</h1>
            <p className="text-muted-foreground">Your car deserves the best. Let's get you scheduled.</p>
        </div>

        <div className="w-full flex justify-center mb-8">
            <div className="flex items-center space-x-4">
                <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted'}`}>1</div>
                    <span>Services</span>
                </div>
                <div className="flex-1 h-px bg-border w-16" />
                <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted'}`}>2</div>
                    <span>Schedule</span>
                </div>
                <div className="flex-1 h-px bg-border w-16" />
                <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted'}`}>3</div>
                    <span>Confirm</span>
                </div>
            </div>
        </div>

      <div className="space-y-6">
        {renderStep()}
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 1}>
            Back
          </Button>
          {step < 3 ? (
            <Button onClick={() => setStep(s => s + 1)} disabled={(step === 1 && selectedServices.length === 0) || (step === 2 && !selectedTime)}>
              Next
            </Button>
          ) : (
            <Button onClick={handleBooking} className="bg-accent text-accent-foreground hover:bg-accent/90">
                <CheckCircle className="mr-2 h-4 w-4" />
                Confirm Booking
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
