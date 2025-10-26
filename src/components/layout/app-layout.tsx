
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Book, Shield, LayoutDashboard, Settings, LogOut, User as UserIcon, History } from "lucide-react";
import { Logo, CollapsedLogo } from "@/app/logo";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserNav } from "./user-nav";
import { getAuth } from "@/lib/auth";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state } = useSidebar();
  
  // This is a client component, but we can't use `getAuth` directly in event handlers.
  // So we'll call it once here. In a real app, this would likely come from a client-side context/store
  // that is initialized from the server.
  const [currentUser, setCurrentUser] = React.useState<any>(null);

  React.useEffect(() => {
    // Since getAuth uses cookies(), it can only be used in Server Components.
    // A proper solution would be to have an API route to get the session
    // and call it here. For now, we'll parse the cookie on the client.
    const getClientAuth = () => {
      const token = document.cookie.split('; ').find(row => row.startsWith('token='));
      if (!token) return null;
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload;
      } catch (e) {
        return null;
      }
    };
    setCurrentUser(getClientAuth());
  }, []);


  const isUser = currentUser?.role === 'USER';
  const isAdmin = currentUser?.role === 'ADMIN';

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
           {state === 'expanded' ? <Logo /> : <CollapsedLogo />}
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {isUser && (
              <>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === "/"}
                    tooltip="Catalog"
                  >
                    <Link href="/">
                      <Book />
                      <span>Book Catalog</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith("/dashboard")}
                    tooltip="Dashboard"
                  >
                    <Link href="/dashboard">
                      <History />
                      <span>My Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith("/profile")}
                    tooltip="Profile"
                  >
                    <Link href="/profile">
                      <UserIcon />
                      <span>My Profile</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            )}

            {isAdmin && (
              <>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith("/admin")}
                    tooltip="Admin"
                    >
                    <Link href="/admin">
                        <Shield />
                        <span>Admin Panel</span>
                    </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            )}
            
            {/* Fallback for when user is not yet loaded */}
            {!currentUser && (
                 <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === "/"}
                    tooltip="Catalog"
                  >
                    <Link href="/">
                      <Book />
                      <span>Book Catalog</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings">
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild variant="outline" tooltip="Log Out">
                <Link href="/login">
                  <LogOut />
                  <span>Log Out</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="p-4 md:p-6 lg:p-8">
        <header className="flex items-center justify-between mb-8">
          <SidebarTrigger className="md:hidden"/>
          <div className="flex-grow" />
          {currentUser && <UserNav user={currentUser} />}
        </header>
        {children}
      </SidebarInset>
    </div>
  );
}
