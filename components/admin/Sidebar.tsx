import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import { NavigationService, ROUTES } from "../../routes";
import { useAdminContext } from "./AdminContext";
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Briefcase,
  Star,
  Image,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: (label: string, section: string, route: ROUTES) => void;
  section: string;
  route: ROUTES;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  isActive,
  isCollapsed,
  onClick,
  section,
  route,
}) => {
  return (
    <div
      className={`flex items-center p-3 my-1 rounded-md cursor-pointer transition-all duration-200 ${
        isActive
          ? "bg-blue-100 text-blue-700"
          : "hover:bg-gray-100 text-gray-700"
      }`}
      onClick={() => onClick(label, section, route)}
    >
      <div className="flex items-center justify-center w-8 h-8">{icon}</div>
      {!isCollapsed && (
        <span className="ml-3 font-medium transition-all duration-200">
          {label}
        </span>
      )}
    </div>
  );
};

const Sidebar: React.FC = () => {
  const { isCollapsed, toggleSidebar, activeSection, setActiveSection } =
    useAdminContext();
  const { logout } = useAuth();

  const menuItems = [
    {
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      section: "dashboard",
      route: ROUTES.DASHBOARD,
    },
    {
      label: "Contact Messages",
      icon: <MessageSquare size={20} />,
      section: "contacts",
      route: ROUTES.DASHBOARD,
    },
    {
      label: "Users",
      icon: <Users size={20} />,
      section: "users",
      route: ROUTES.DASHBOARD,
    },
    {
      label: "Services",
      icon: <Briefcase size={20} />,
      section: "services",
      route: ROUTES.DASHBOARD,
    },
    {
      label: "Testimonials",
      icon: <Star size={20} />,
      section: "testimonials",
      route: ROUTES.DASHBOARD,
    },
    {
      label: "Gallery",
      icon: <Image size={20} />,
      section: "gallery",
      route: ROUTES.DASHBOARD,
    },
  ];

  const handleItemClick = (label: string, section: string, route: ROUTES) => {
    setActiveSection(section);
    NavigationService.navigate(route);
  };

  const handleLogout = () => {
    logout();
    NavigationService.navigate(ROUTES.LOGIN);
  };

  return (
    <div
      className={`h-screen bg-white border-r border-gray-200 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      } fixed left-0 top-0 z-30`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed && (
          <div className="font-bold text-xl text-blue-700">AI-Solutions</div>
        )}
        <button
          onClick={toggleSidebar}
          className={`p-1 rounded-full hover:bg-gray-100 ${
            isCollapsed ? "mx-auto" : ""
          }`}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="p-3">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeSection === item.section}
            isCollapsed={isCollapsed}
            onClick={handleItemClick}
            section={item.section}
            route={item.route}
          />
        ))}

        <div className="border-t border-gray-200 my-3"></div>

        <SidebarItem
          icon={<LogOut size={20} />}
          label="Logout"
          isActive={false}
          isCollapsed={isCollapsed}
          onClick={() => handleLogout()}
          section=""
          route={ROUTES.LOGIN}
        />
      </div>
    </div>
  );
};

export default Sidebar;
