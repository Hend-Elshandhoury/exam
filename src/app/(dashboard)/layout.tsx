import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

import DashboardSidebar from "./../../components/layout/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/layout/dashboard/DashboardHeader";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <div className="block">
          <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 ">
            <DashboardHeader />
            <div className="mx-6 bg-gray-50"> {children}</div>{" "}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
