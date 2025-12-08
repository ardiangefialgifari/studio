"use client"

import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { APPOINTMENTS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
    const { user } = useAuth();

    const getInitials = (name: string | null | undefined) => {
        if (!name) return 'U';
        return name
        .split(' ')
        .map((n) => n[0])
        .join('');
    };

    const recentAppointments = APPOINTMENTS.slice(0, 3);

    return (
        <div className="container mx-auto p-0 grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1 space-y-8">
                 <Card>
                    <CardHeader className="items-center">
                        <Avatar className="w-24 h-24 mb-4">
                            <AvatarImage src={user?.photoURL || ''} alt={user?.displayName || ''} />
                            <AvatarFallback className="text-3xl">{getInitials(user?.displayName)}</AvatarFallback>
                        </Avatar>
                        <CardTitle>{user?.displayName}</CardTitle>
                        <CardDescription>{user?.email}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                        <Button variant="outline">Edit Profile</Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {recentAppointments.map(appt => (
                            <div key={appt.id} className="flex items-center">
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">{appt.service.name}</p>
                                    <p className="text-sm text-muted-foreground">{appt.date.toLocaleDateString()}</p>
                                </div>
                                <Badge variant={appt.status === 'Completed' ? 'secondary' : 'default'}>{appt.status}</Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Manage your personal details and preferences.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input id="firstName" defaultValue={user?.displayName?.split(' ')[0]} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" defaultValue={user?.displayName?.split(' ')[1] || ''} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" defaultValue={user?.email || ''} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="vehicle">Primary Vehicle</Label>
                            <Input id="vehicle" placeholder="e.g. 2023 Toyota RAV4" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="ml-auto">Save Changes</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
