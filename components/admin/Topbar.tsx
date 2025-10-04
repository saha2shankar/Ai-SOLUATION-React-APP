import React, { useEffect, useState } from "react";
import { Bell, Search, User, LogOut, ChevronDown, Menu } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { NavigationService, ROUTES } from "../../routes";
import { useAdminContext } from "./AdminContext";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { getContactSubmissions } from "../../services/dashboardService";

interface TopbarProps {
  sidebarWidth: string;
}

const Topbar: React.FC<TopbarProps> = ({ sidebarWidth }) => {
  const { user, logout } = useAuth();
  const { toggleSidebar } = useAdminContext();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const { token } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [contacts, setContacts] = useState<any[]>([]);
  dayjs.extend(relativeTime);
  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!token) {
          throw new Error("Authentication token is missing");
        }

        const response = await getContactSubmissions(token);

        // Sort by submittedAt descending (newest first)
        const sortedContacts = response.data.sort(
          (a, b) =>
            new Date(b.submissionDate).getTime() -
            new Date(a.submissionDate).getTime()
        );

        setContacts(sortedContacts);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch contact submissions"
        );
        console.error("Error fetching contacts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [token]);

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
    if (showNotifications) setShowNotifications(false);
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (showProfileMenu) setShowProfileMenu(false);
  };

  const handleLogout = () => {
    logout();
    NavigationService.navigate(ROUTES.LOGIN);
  };

  return (
    <header
      className="fixed right-0 top-0 h-16 bg-white shadow-sm flex items-center justify-between px-6 z-10 transition-all duration-300"
      style={{ width: `calc(100% - ${sidebarWidth})` }}
    >
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-full hover:bg-gray-100 mr-4 lg:hidden"
        >
          <Menu size={20} />
        </button>
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={toggleNotifications}
            className="p-2 rounded-full hover:bg-gray-100 relative"
          >
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg border border-gray-200 z-50">
              <div className="p-3 border-b border-gray-200">
                <h3 className="font-semibold">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {loading ? (
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                  </div>
                ) : error ? (
                  <div className="p-4 text-red-600">{error}</div>
                ) : contacts.length === 0 ? (
                  <div className="p-4 text-gray-500">No new notifications</div>
                ) : (
                  contacts.slice(0, 5).map((contact) => (
                    <div
                      key={contact.id}
                      className="px-4 py-3 hover:bg-gray-100 border-b border-gray-100"
                    >
                      <p className="text-sm text-gray-700">
                        New contact submission from{" "}
                        <span className="font-semibold">
                          {contact.fullName}
                        </span>
                        <span className="text-gray-500">({contact.email})</span>
                      </p>
                      <p className="text-xs text-gray-400">
                        {dayjs(contact.submissionDate).fromNow()}
                      </p>
                    </div>
                  ))
                )}
              </div>
              <div className="p-2 text-center border-t border-gray-200">
                <button
                  className="text-sm text-blue-600 hover:text-blue-800"
                  onClick={() => NavigationService.navigate(ROUTES.DASHBOARD)}
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={toggleProfileMenu}
            className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100"
          >
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
              <span>
                {user?.email ? (
                  user.email.charAt(0).toUpperCase()
                ) : (
                  <User size={16} />
                )}
              </span>
            </div>
            <span className="hidden md:block">
              {user?.email || "Admin User"}
            </span>
            <ChevronDown size={16} />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
              <div className="p-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 w-full p-2 text-left rounded-md hover:bg-gray-100 text-red-600"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
