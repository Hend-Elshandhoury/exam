"use client";

import { CircleUserRound, Lock, LogOut } from "lucide-react";
import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/tailwind-merge";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";
import { useMutation } from "@tanstack/react-query";
import { logoutUser } from "@/lib/api/setting.api";

export default function AccountSettingSidebar() {

  const {mutate , isLoading} = useMutation({
    mutationFn: () => logoutUser(),
    onSuccess: () => signOut({ callbackUrl: "/login" }),
    onError: (err: any) => alert(err?.message || "Logout failed"),
  });

  const menuItems = [
    {
      title: "Profile",
      url: "/diplomas/account-setting/profile",
      icon: CircleUserRound,
      isActive: true,
    },
    {
      title: "Change Password",
      url: "/diplomas/account-setting/change-password",
      icon: Lock,
      isActive: false,
    },
  ];

  return (
    <Sidebar className="bg-white flex flex-col max-w-xs relative h-[500px] font-[family-name:var(--font-geist-mono)] p-6">
      {/* Sidebar Menu */}
      <SidebarContent className="bg-white">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="flex flex-col gap-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "flex items-center gap-3 py-4 w-full px-4 text-base font-medium ",
                      item.isActive
                        ? "text-blue-600 bg-blue-100 border border-blue-500"
                        : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                    )}
                  >
                    <Link
                      href={item.url}
                      className="flex items-center gap-3 w-full"
                    >
                      <item.icon className="h-8 w-8" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <Button
          onClick={() => mutate()}
          disabled={isLoading}
          className="w-full flex justify-start gap-3 py-2.5 px-4 text-left text-red-600 text-base font-medium bg-red-50 hover:bg-red-100"
        >
          <LogOut className="h-6 w-6 rotate-180" />
          <span>{isLoading ? "Logging out..." : "Logout"}</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
