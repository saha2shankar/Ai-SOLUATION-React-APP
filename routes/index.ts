export enum ROUTES {
  HOME = "HOME",
  SERVICES = "SERVICES",
  SUCCESS_STORIES = "SUCCESS_STORIES",
  TESTIMONIALS = "TESTIMONIALS",
  NEWS_AND_EVENTS = "NEWS_AND_EVENTS",
  CONTACT = "CONTACT",
  BRAND_COLORS = "BRAND_COLORS",
  GALLERY = "GALLERY",
  LOGIN = "LOGIN",
  DASHBOARD = "DASHBOARD",
  ADMIN_CONTACTS = "ADMIN_CONTACTS",
  ADMIN_USERS = "ADMIN_USERS",
  ADMIN_SERVICES = "ADMIN_SERVICES",
  ADMIN_TESTIMONIALS = "ADMIN_TESTIMONIALS",
  ADMIN_GALLERY = "ADMIN_GALLERY",
  NOT_FOUND = "NOT_FOUND",
}

// Map routes to URL paths
export const ROUTE_PATHS: Record<ROUTES, string> = {
  [ROUTES.HOME]: "/",
  [ROUTES.SERVICES]: "/services",
  [ROUTES.SUCCESS_STORIES]: "/success-stories",
  [ROUTES.TESTIMONIALS]: "/testimonials",
  [ROUTES.NEWS_AND_EVENTS]: "/news-and-events",
  [ROUTES.CONTACT]: "/contact",
  [ROUTES.BRAND_COLORS]: "/brand-colors",
  [ROUTES.GALLERY]: "/gallery",
  [ROUTES.LOGIN]: "/login",
  [ROUTES.DASHBOARD]: "/dashboard",
  [ROUTES.ADMIN_CONTACTS]: "/dashboard/contacts",
  [ROUTES.ADMIN_USERS]: "/dashboard/users",
  [ROUTES.ADMIN_SERVICES]: "/dashboard/services",
  [ROUTES.ADMIN_TESTIMONIALS]: "/dashboard/testimonials",
  [ROUTES.ADMIN_GALLERY]: "/dashboard/gallery",
  [ROUTES.NOT_FOUND]: "/404",
};

// Map URL paths to routes
export const PATH_TO_ROUTE: Record<string, ROUTES> = Object.entries(
  ROUTE_PATHS
).reduce((acc, [route, path]) => {
  acc[path] = route as ROUTES;
  return acc;
}, {} as Record<string, ROUTES>);

type RouteChangeListener = (route: ROUTES) => void;

class NavigationServiceClass {
  private currentRoute: ROUTES = ROUTES.HOME;
  private listeners: RouteChangeListener[] = [];

  constructor() {
    // Initialize route based on current URL path
    this.initFromUrl();

    // Listen for popstate events (browser back/forward buttons)
    window.addEventListener("popstate", () => {
      this.initFromUrl();
    });
  }

  private initFromUrl(): void {
    const path = window.location.pathname;
    const route = PATH_TO_ROUTE[path] || ROUTES.NOT_FOUND;
    this.currentRoute = route;
    this.notifyListeners();
  }

  navigate(route: ROUTES): void {
    const path = ROUTE_PATHS[route];

    // Update browser history
    window.history.pushState({}, "", path);

    // Update current route
    this.currentRoute = route;
    this.notifyListeners();
  }

  getCurrentRoute(): ROUTES {
    return this.currentRoute;
  }

  getPathForRoute(route: ROUTES): string {
    return ROUTE_PATHS[route];
  }

  subscribe(listener: RouteChangeListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener(this.currentRoute));
  }
}

export const NavigationService = new NavigationServiceClass();
