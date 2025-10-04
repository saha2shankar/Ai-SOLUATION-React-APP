import React from "react";
import ProtectedRoute from "../../components/ProtectedRoute";
import AdminGallery from "../../components/admin/AdminGallery";

const DashboardGalleryPage: React.FC = () => {
  return (
    <ProtectedRoute>
      <AdminGallery />
    </ProtectedRoute>
  );
};

export default DashboardGalleryPage;
