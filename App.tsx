import React from "react";
import { Toaster } from "./common/components/ui/sonner";
import { MainLayout } from "./common/layouts";
import HomePage from "./pages/Home";
import SolutionsPage from "./pages/Solutions";
import ProjectsPage from "./pages/Projects";
import ArticlesPage from "./pages/Articles";
import ContactPage from "./pages/Contact";
import TestimonialsPage from "./pages/Testimonials";
import GalleryPage from "./pages/Gallery";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/Dashboard";
import { NavigationService, ROUTES } from "./routes";
import { AuthProvider } from "./contexts/AuthContext";
import { Router } from "./components/Router";

export default function App() {
  const renderContent = (currentRoute: ROUTES) => {
    switch (currentRoute) {
      case ROUTES.HOME:
        return <HomePage />;
      case ROUTES.SERVICES:
        return <SolutionsPage />;
      case ROUTES.SUCCESS_STORIES:
        return <ProjectsPage />;
      case ROUTES.NEWS_AND_EVENTS:
        return <ArticlesPage />;
      case ROUTES.CONTACT:
        return <ContactPage />;
      case ROUTES.TESTIMONIALS:
        return <TestimonialsPage />;
      case ROUTES.GALLERY:
        return <GalleryPage />;
      case ROUTES.LOGIN:
        return <LoginPage />;
      case ROUTES.DASHBOARD:
        return <DashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AuthProvider>
      <Router>
        {(currentRoute) => {
          const isDashboardRoute = currentRoute === ROUTES.DASHBOARD;
          const isLoginRoute = currentRoute === ROUTES.LOGIN;

          return (
            <>
              {isLoginRoute || isDashboardRoute ? (
                // Render LoginPage and Dashboard without MainLayout
                renderContent(currentRoute)
              ) : (
                // Render other pages with MainLayout
                <MainLayout>{renderContent(currentRoute)}</MainLayout>
              )}
              <Toaster />
            </>
          );
        }}
      </Router>
    </AuthProvider>
  );
}
