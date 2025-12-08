import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { APPOINTMENTS } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function AppointmentsPage() {
  const upcomingAppointments = APPOINTMENTS.filter(
    (appt) => appt.status === "Upcoming"
  ).sort((a,b) => a.date.getTime() - b.date.getTime());
  const pastAppointments = APPOINTMENTS.filter(
    (appt) => appt.status !== "Upcoming"
  ).sort((a,b) => b.date.getTime() - a.date.getTime());

  return (
    <div className="container mx-auto p-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">My Appointments</h1>
        <p className="text-muted-foreground">
          View and manage your upcoming and past service appointments.
        </p>
      </div>
      <Card>
        <CardContent className="p-0">
            <Tabs defaultValue="upcoming">
              <div className="p-4 border-b">
                <TabsList>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="past">History</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="upcoming" className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {upcomingAppointments.length > 0 ? (
                      upcomingAppointments.map((appt) => (
                        <TableRow key={appt.id}>
                          <TableCell className="font-medium">
                            {appt.service.name}
                          </TableCell>
                          <TableCell>{appt.date.toLocaleDateString()}</TableCell>
                          <TableCell>{appt.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</TableCell>
                          <TableCell className="text-right">
                             <Button variant="outline" size="sm">Cancel</Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">
                          No upcoming appointments.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TabsContent>
              <TabsContent value="past" className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pastAppointments.map((appt) => (
                      <TableRow key={appt.id}>
                        <TableCell className="font-medium">
                          {appt.service.name}
                        </TableCell>
                        <TableCell>{appt.date.toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Badge variant={appt.status === 'Completed' ? "secondary" : "destructive"}>
                            {appt.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="secondary" size="sm">Book Again</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
