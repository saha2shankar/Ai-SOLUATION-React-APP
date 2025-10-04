import { useEffect, useState } from "react";
import { NavigationService, ROUTES, PATH_TO_ROUTE } from "../routes";
import { useAuth } from "../contexts/AuthContext";

interface RouterProps {
  children: (currentRoute: ROUTES) => React.ReactNode;
}

export function Router({ children }: RouterProps) {
  const [currentRoute, setCurrentRoute] = useState<ROUTES>(
    NavigationService.getCurrentRoute()
  );
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Subscribe to route changes
    const unsubscribe = NavigationService.subscribe((route) => {
      setCurrentRoute(route);
    });

    // Handle protected routes on initial load or refresh
    const currentPath = window.location.pathname;
    const route = PATH_TO_ROUTE[currentPath] || ROUTES.HOME;

    // If trying to access dashboard routes but not authenticated, redirect to login
    if (currentPath.startsWith("/dashboard") && !isAuthenticated) {
      NavigationService.navigate(ROUTES.LOGIN);
    }
    // If already authenticated and trying to access login page, redirect to dashboard
    else if (isAuthenticated && route === ROUTES.LOGIN) {
      NavigationService.navigate(ROUTES.DASHBOARD);
    }

    // Clean up subscription on unmount
    return () => unsubscribe();
  }, [isAuthenticated]);

  return <>{children(currentRoute)}</>;
}
