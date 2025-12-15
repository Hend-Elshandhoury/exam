import AuthSidebar from "@/components/layout/auth/authSidebar";
import React from "react";


export default function Layout({ children }: { children: React.ReactNode }) {
 


  return (
    <div className="flex min-h-screen">
      <AuthSidebar />
      {children}
    </div>
  );
}
