import AccountSettingSidebar from "@/components/layout/dashboard/AccountSettingSidebar";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-auto bg-gray-50">
      <AccountSettingSidebar />
      <main className="flex-1 ">{children}</main>
    </div>
  );
}
