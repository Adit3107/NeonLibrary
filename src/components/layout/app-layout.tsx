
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
import { users } from "@/lib/data";

// Mock current user - in a real app, this would come from an auth context
const currentUser = users[0]; // The Admin User

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state } = useSidebar();
  
  const isUser = currentUser.role === 'user';
  const isAdmin = currentUser.role === 'admin';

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
                    isActive={pathname.startsWith("/history")}
                    tooltip="History"
                  >
                    <Link href="/history">
                      <History />
                      <span>My History</span>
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
                    isActive={pathname.startsWith("/dashboard")}
                    tooltip="Dashboard"
                  >
                    <Link href="/dashboard">
                      <LayoutDashboard />
                      <span>My Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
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
          <UserNav user={currentUser} />
        </header>
        {children}
      </SidebarInset>
    </div>
  );
}
