import type { LucideIcon } from 'lucide-react';

export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  icon: React.ComponentType<{ className?: string }>;
};

export type Appointment = {
  id: string;
  service: Service;
  date: Date;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
};

export type User = {
  name: string;
  email: string;
  avatar: string;
};
