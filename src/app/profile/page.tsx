
'use client';

import { AppLayout } from "@/components/layout/app-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";

// This would typically come from a session/auth context
interface UserProfile {
    name: string;
    email: string;
    phone: string;
    address: string;
}

export default function ProfilePage() {
  const { toast } = useToast();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch this from an API endpoint like /api/user/profile
    // For now, we'll simulate it.
    const fetchUserProfile = async () => {
        setIsLoading(true);
        // Simulate fetching user data
        await new Promise(resolve => setTimeout(resolve, 500));
        setUser({
            name: "Jane Doe",
            email: "jane.doe@example.com",
            phone: "+1 234 567 890",
            address: "123 Bookworm Lane, Readville, USA"
        });
        setIsLoading(false);
    };
    fetchUserProfile();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Logic to update user profile would go here
    toast({
      title: "Profile Updated",
      description: "Your information has been saved.",
    });
  };

  if (isLoading || !user) {
    return (
        <AppLayout>
             <div className="flex flex-col gap-8">
                <header>
                    <h1 className="font-headline text-4xl font-bold">My Profile</h1>
                    <p className="text-muted-foreground">View and update your personal information.</p>
                </header>
                <Card>
                    <CardHeader>
                        <CardTitle>Your Information</CardTitle>
                        <CardDescription>Loading your profile details...</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="space-y-2">
                            <Label>Name</Label>
                            <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                       </div>
                        <div className="space-y-2">
                            <Label>Email</Label>
                             <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                        </div>
                         <div className="space-y-2">
                            <Label>Phone</Label>
                             <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
                        </div>
                         <div className="space-y-2">
                            <Label>Address</Label>
                             <div className="h-20 w-full rounded-md bg-muted animate-pulse" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    )
  }


  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="font-headline text-4xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">
            View and update your personal information.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Your Information</CardTitle>
            <CardDescription>
              This is how your information appears in the library system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue={user.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user.email} disabled />
              </div>
               <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" defaultValue={user.phone} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" defaultValue={user.address} />
              </div>
              <Button type="submit">Save Changes</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
