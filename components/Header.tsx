import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { NavigationService, ROUTES } from "../routes";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { key: ROUTES.HOME, label: "Home" },
    { key: ROUTES.SERVICES, label: "Services" },
    { key: ROUTES.SUCCESS_STORIES, label: "Success Stories" },
    { key: ROUTES.TESTIMONIALS, label: "Testimonials" },
    { key: ROUTES.NEWS_AND_EVENTS, label: "Articles & Events" },
    { key: ROUTES.GALLERY, label: "Gallery" },

    { key: ROUTES.CONTACT, label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <a
            className="flex items-center space-x-2 cursor-pointer group"
            href={NavigationService.getPathForRoute(ROUTES.HOME)}
            onClick={(e) => {
              e.preventDefault();
              NavigationService.navigate(ROUTES.HOME);
            }}
          >
            <img
              src="https://static.vecteezy.com/system/resources/previews/032/505/082/non_2x/artificial-intelligence-icon-design-free-png.png"
              alt="logo"
              className="h-10"
            />
            <span className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              AI-Solutions
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => {
              const isActive = NavigationService.getCurrentRoute() === item.key;
              return (
                <a
                  key={item.key}
                  href={NavigationService.getPathForRoute(item.key)}
                  onClick={(e) => {
                    e.preventDefault();
                    NavigationService.navigate(item.key);
                  }}
                  className={`relative px-2 py-1 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }
                  `}
                >
                  {item.label}
                  {/* underline animation */}
                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 w-full bg-blue-600 transform scale-x-0 transition-transform origin-left ${
                      isActive ? "scale-x-100" : "group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation (Slide Down) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md border-t shadow-lg">
          <nav className="flex flex-col space-y-2 py-4 px-4">
            {menuItems.map((item) => {
              const isActive = NavigationService.getCurrentRoute() === item.key;
              return (
                <a
                  key={item.key}
                  href={NavigationService.getPathForRoute(item.key)}
                  onClick={(e) => {
                    e.preventDefault();
                    NavigationService.navigate(item.key);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
