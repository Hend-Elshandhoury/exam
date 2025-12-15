"use client";

import { GraduationCap } from "lucide-react";
import React from "react";
import { usePathname } from "next/navigation";

export default function DashboardHeader() {
  const pathname = usePathname(); 
  const lastPath = pathname.split("/").filter(Boolean).pop();


  return (
    <div className="w-full flex-1 overflow-y-auto">
      <nav className="bg-white sticky top-0 z-50 h-14">
        <div className="container mx-auto flex p-4 items-center justify-between">
          <h1 className="capitalize text-sm text-gray-600">
            {pathname}
          </h1>
        </div>
      </nav>

      <div className="bg-blue-600 p-4 m-6 ">
        <div className="flex items-center gap-3">
          <GraduationCap className="h-6 w-6 text-white" />
          <h1 className="text-2xl font-bold text-white">
            {lastPath}
          </h1>
        </div>
      </div>
    </div>
  );
}
