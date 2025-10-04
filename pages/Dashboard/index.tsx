import React from "react";
import MainLayout from "../../components/admin/MainLayout";
import ProtectedRoute from "../../components/ProtectedRoute";

const DashboardPage: React.FC = () => {
  return (
    <ProtectedRoute>
      <MainLayout />
    </ProtectedRoute>
  );
};

export default DashboardPage;
