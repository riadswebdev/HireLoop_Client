import DashboardSidebar from "@/components/dashboard/DashbardSidebar";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main className="flex-1 m-5">{children}</main>
    </div>
  );
};

export default DashboardLayout;
