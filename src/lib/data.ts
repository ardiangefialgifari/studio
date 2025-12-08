import type { Service, Appointment } from './types';
import {
  CarWashIcon,
  DetailingIcon,
  OilIcon,
  PaintIcon,
  TireIcon,
  WindshieldIcon,
} from '@/components/icons';

export const SERVICES: Service[] = [
  {
    id: 'premium-wash',
    name: 'Premium Wash',
    description: 'Full exterior hand wash, wheel cleaning, and tire dressing.',
    price: 45,
    duration: 30,
    icon: CarWashIcon,
  },
  {
    id: 'interior-detailing',
    name: 'Interior Detailing',
    description: 'Deep cleaning of all interior surfaces, including carpets, upholstery, and dashboard.',
    price: 150,
    duration: 120,
    icon: DetailingIcon,
  },
  {
    id: 'exterior-detailing',
    name: 'Exterior Detailing',
    description: 'Includes a premium wash, clay bar treatment, polishing, and a wax/sealant application.',
    price: 200,
    duration: 180,
    icon: PaintIcon,
  },
  {
    id: 'full-detail',
    name: 'The Full Spa',
    description: 'The ultimate package. Combines both interior and exterior detailing for a complete rejuvenation.',
    price: 320,
    duration: 300,
    icon: CarWashIcon,
  },
  {
    id: 'oil-change',
    name: 'Synthetic Oil Change',
    description: 'Full synthetic oil change with a premium filter. Recommended every 5,000-7,500 miles.',
    price: 80,
    duration: 45,
    icon: OilIcon,
  },
  {
    id: 'tire-rotation',
    name: 'Tire Rotation',
    description: 'Rotation of tires to ensure even wear and extend tire life.',
    price: 25,
    duration: 20,
    icon: TireIcon,
  },
  {
    id: 'windshield-repair',
    name: 'Windshield Chip Repair',
    description: 'Repair small chips and cracks in your windshield to prevent spreading.',
    price: 60,
    duration: 45,
    icon: WindshieldIcon,
  },
];

const now = new Date();

export const APPOINTMENTS: Appointment[] = [
  {
    id: 'appt-1',
    service: SERVICES[1],
    date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3, 10, 0),
    status: 'Upcoming',
  },
  {
    id: 'appt-2',
    service: SERVICES[0],
    date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5, 14, 30),
    status: 'Upcoming',
  },
  {
    id: 'appt-3',
    service: SERVICES[3],
    date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7, 9, 0),
    status: 'Completed',
  },
  {
    id: 'appt-4',
    service: SERVICES[4],
    date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 14, 11, 0),
    status: 'Completed',
  },
    {
    id: 'appt-5',
    service: SERVICES[2],
    date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30, 13, 0),
    status: 'Completed',
  },
];
