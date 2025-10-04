import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { AdminProvider, useAdminContext } from "./AdminContext";
import DashboardContent from "./DashboardContent";

interface MainLayoutProps {
  children?: React.ReactNode;
}

const MainLayoutContent: React.FC = () => {
  const { isCollapsed } = useAdminContext();
  const sidebarWidth = isCollapsed ? "4rem" : "16rem";

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div
        className="flex flex-col transition-all duration-300"
        style={{
          marginLeft: sidebarWidth,
          width: `calc(100% - ${sidebarWidth})`,
        }}
      >
        <Topbar sidebarWidth={sidebarWidth} />

        <main className="p-6 mt-16 overflow-auto">
          <DashboardContent />
        </main>
      </div>
    </div>
  );
};

const MainLayout: React.FC<MainLayoutProps> = () => {
  return (
    <AdminProvider>
      <MainLayoutContent />
    </AdminProvider>
  );
};

export default MainLayout;
