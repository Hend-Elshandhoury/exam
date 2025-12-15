import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, User, MoreVertical, Folder } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils/tailwind-merge";

export default function DashboardSidebar() {
  const menuItems = [
    {
      title: "Diplomas",
      url: "/diplomas",
      icon: GraduationCap,
      isActive: true,
    },
    {
      title: "Exams",
      url: "/diplomas/exams",
      icon: GraduationCap,
      isActive: false,
    },
    {
      title: "Account Settings",
      url: "/diplomas/account-setting",
      icon: User,
      isActive: false,
    },
  ];

  return (
    <Sidebar
      className="bg-blue-50  border flex flex-col justify-center items-center font-[family-name:var(--font-geist-mono)] p-10
h-full"
    >
      <SidebarHeader className="bg-blue-50">
        <div className="">
          <Image
            src="/assets/images/elevate-logo.png"
            alt="logo"
            width={192}
            height={37}
            className="h-auto bg-slate-600"
          />
        </div>
        <div className="flex items-center  mb-8 lg:mb-16 ">
          <Image
            src="/assets/icons/folder-code.svg"
            alt="Logo"
            className="w-8 h-8"
            width={40}
            height={40}
          />
          <span className="text-xl font-semibold text-blue-600">Exam App</span>
        </div>
      </SidebarHeader>

      <SidebarContent className="w-full bg-blue-50">
        <SidebarGroup className="py-1">
          <SidebarGroupContent>
            <SidebarMenu className="">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "text-base font-medium text-gray-500 px-4 py-5",
                      item.isActive
                        ? "text-blue-600 bg-blue-100 border border-blue-500 rounded-none"
                        : "text-gray-500"
                    )}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span className="">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-blue-50">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 border-2 border-blue-600 overflow-hidden flex-shrink-0">
            <Image
              src="/assets/images/profile.jpg"
              alt="profile"
              width={56}
              height={56}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-base font-medium text-blue-600 truncate">
              Firstname
            </p>
            <p className="text-sm text-gray-500 truncate">
              user-email@example.com
            </p>
          </div>
          <button className=" hover:bg-gray-100 ">
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
