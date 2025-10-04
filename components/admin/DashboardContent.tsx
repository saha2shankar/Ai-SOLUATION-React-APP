import React, { useEffect, useState } from "react";
import { useAdminContext } from "./AdminContext";
import { BarChart, Activity, Users, MessageSquare } from "lucide-react";
import AdminGallery from "./AdminGallery";
import AdminTestimonials from "./AdminTestimonials";
import AdminService from "./AdminServices";
import AdminContactList from "./AdminContactList";
import AdminUserList from "./AdminUser";
import { useAuth } from "../../contexts/AuthContext";
import {
  DashboardData,
  getContactSubmissions,
  getDashboardData,
} from "../../services/dashboardService";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import MonthlyContactsChart from "../MonthlyContactsChart";

const DashboardContent: React.FC = () => {
  const { activeSection } = useAdminContext();

  const { token } = useAuth();
  const [dashboardData, setDashboardData] =
    React.useState<DashboardData | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [contacts, setContacts] = useState<any[]>([]);

  dayjs.extend(relativeTime);

  // Fetch dashboard data from API

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) return;
      setLoading(true);
      setError(null);
      try {
        const response = await getDashboardData(token);
        if (response.status === "success") {
          setDashboardData(response.data);
        } else {
          setError(response.message || "Failed to load dashboard data.");
        }
      } catch (err) {
        setError("An error occurred while fetching dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [token]);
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

  const renderDashboard = () => (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Contacts"
          value={Number(dashboardData?.totalContacts ?? "0").toLocaleString()}
          icon={<MessageSquare className="text-blue-500" />}
          change=""
          trend="up"
        />
        <StatCard
          title="Active Users"
          value={Number(dashboardData?.totalUsers ?? "0").toLocaleString()}
          icon={<Users className="text-green-500" />}
          change=""
          trend="up"
        />
        <StatCard
          title="Services"
          value="8"
          icon={<Activity className="text-purple-500" />}
          change=""
          trend="neutral"
        />
        <StatCard
          title="Total Testimonials"
          value="07"
          icon={<BarChart className="text-orange-500" />}
          change=""
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {contacts.length === 0 ? (
              <p className="text-gray-500">No recent contact submissions.</p>
            ) : (
              contacts.slice(0, 5).map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-start pb-4 border-b border-gray-100"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <MessageSquare size={18} className="text-blue-600" />
                  </div>
                  <div className="flex row justify-between w-full">
                    <div>
                      <p className="font-medium">{contact.fullName}</p>
                      <p className="text-sm text-gray-500">{contact.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        {dayjs(contact.submissionDate).fromNow()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="">
            <div className="App">
              {token && <MonthlyContactsChart token={token} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact messages section
  const renderContacts = () => <AdminContactList />;

  // Users section
  const renderUsers = () => <AdminUserList></AdminUserList>;

  // Services section
  const renderServices = () => <AdminService />;

  // Testimonials section
  const renderTestimonials = () => <AdminTestimonials />;

  // Gallery section
  const renderGallery = () => <AdminGallery />;

  // Render the appropriate content based on active section
  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();
      case "contacts":
        return renderContacts();
      case "users":
        return renderUsers();
      case "services":
        return renderServices();
      case "testimonials":
        return renderTestimonials();
      case "gallery":
        return renderGallery();
      default:
        return renderDashboard();
    }
  };

  return <div className="h-full">{renderContent()}</div>;
};

// Stat Card Component
interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change: string;
  trend: "up" | "down" | "neutral";
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  trend,
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="p-2 rounded-full bg-gray-50">{icon}</div>
      </div>
      <div
        className={`mt-4 text-sm ${
          trend === "up"
            ? "text-green-500"
            : trend === "down"
            ? "text-red-500"
            : "text-gray-500"
        }`}
      >
        {change}
      </div>
    </div>
  );
};

// Action Button Component
interface ActionButtonProps {
  label: string;
  icon: React.ReactNode;
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, icon }) => {
  return (
    <button className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="mr-2">{icon}</div>
      <span className="font-medium">{label}</span>
    </button>
  );
};

export default DashboardContent;
