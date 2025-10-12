import React, { useState, useEffect } from "react";
import {
  Search,
  Eye,
  RefreshCw,
  AlertCircle,
  Inbox,
  X,
  Filter,
  ChevronDown,
  ChevronUp,
  User,
  Mail,
  Building,
  MapPin,
  Briefcase,
  Calendar,
  MoreHorizontal,
  Download,
  Archive,
  Edit,
  MessageSquare,
  Check,
  Clock,
  MailCheck,
} from "lucide-react";
import {
  getContactSubmissions,
  ContactSubmission,
  downloadContacts,
  updateContactStatus,
} from "../../services/dashboardService";
import { useAuth } from "../../contexts/AuthContext";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { toast } from "sonner";
dayjs.extend(relativeTime);

interface FilterOptions {
  search: string;
  sort: string;
  status: string;
}

const AdminContactList: React.FC = () => {
  const { token } = useAuth();
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<ContactSubmission[]>(
    []
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    sort: "newest",
    status: "all",
  });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedContact, setSelectedContact] =
    useState<ContactSubmission | null>(null);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [exportMenuOpen, setExportMenuOpen] = useState<boolean>(false);
  const [statusUpdateContact, setStatusUpdateContact] =
    useState<ContactSubmission | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState<boolean>(false);
  const itemsPerPage = 10;

  // Fetch contacts from API
  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!token) {
          throw new Error("Authentication token is missing");
        }
        const response = await getContactSubmissions(token);
        setContacts(response.data);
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

  // Filter contacts based on filters
  useEffect(() => {
    filterContacts();
  }, [filters, contacts]);

  const filterContacts = () => {
    if (!contacts.length) return;

    let result = [...contacts];

    // Apply search filter
    if (filters.search.trim()) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(
        (contact) =>
          contact.fullName.toLowerCase().includes(searchTerm) ||
          contact.email.toLowerCase().includes(searchTerm) ||
          contact.country.toLowerCase().includes(searchTerm) ||
          (contact.companyName &&
            contact.companyName.toLowerCase().includes(searchTerm))
      );
    }

    // Apply status filter
    if (filters.status !== "all") {
      result = result.filter((contact) =>
        contact.status
          ? contact.status === filters.status
          : filters.status === "pending"
      );
    }

    // Apply sorting
    if (filters.sort === "newest") {
      result = [...result].sort((a, b) => b.id - a.id);
    } else if (filters.sort === "oldest") {
      result = [...result].sort((a, b) => a.id - b.id);
    } else if (filters.sort === "name") {
      result = [...result].sort((a, b) => a.fullName.localeCompare(b.fullName));
    }

    setFilteredContacts(result);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, search: e.target.value });
  };

  const handleSort = (sortOption: string) => {
    setFilters({ ...filters, sort: sortOption });
  };

  const handleStatusFilter = (statusOption: string) => {
    setFilters({ ...filters, status: statusOption });
  };

  const handleViewDetails = (contact: ContactSubmission) => {
    setSelectedContact(contact);
  };

  const handleCloseDetails = () => {
    setSelectedContact(null);
  };

  const handleRefresh = () => {
    setLoading(true);
    const fetchContacts = async () => {
      try {
        if (!token) return;
        const response = await getContactSubmissions(token);
        setContacts(response.data);
      } catch (err) {
        console.error("Error refreshing contacts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  };

  const handleOpenStatusUpdate = (contact: ContactSubmission) => {
    setStatusUpdateContact(contact);
  };

  const handleCloseStatusUpdate = () => {
    setStatusUpdateContact(null);
  };

  const handleStatusUpdate = async (status: string) => {
    if (!statusUpdateContact || !token) return;

    setUpdatingStatus(true);
    try {
      const response = await updateContactStatus(
        token,
        statusUpdateContact.id,
        status
      );

      if (response.status === "success") {
        // Update the contact in the local state
        const updatedContacts = contacts.map((contact) =>
          contact.id === statusUpdateContact.id
            ? { ...contact, status }
            : contact
        );

        setContacts(updatedContacts);
        setFilteredContacts((prevFiltered) =>
          prevFiltered.map((contact) =>
            contact.id === statusUpdateContact.id
              ? { ...contact, status }
              : contact
          )
        );

        toast.success("Contact status updated successfully");
        setStatusUpdateContact(null);
      } else {
        toast.error("Failed to update contact status");
      }
    } catch (error) {
      console.error("Error updating contact status:", error);
      toast.error("An error occurred while updating the status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusBadgeClass = (status: string | undefined) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "replied":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get current page items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredContacts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredContacts.length / itemsPerPage);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Status Update Popup */}
      {statusUpdateContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">Update Status</h3>
              <button
                onClick={handleCloseStatusUpdate}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mb-4">
              Update status for contact:{" "}
              <span className="font-medium">
                {statusUpdateContact.fullName}
              </span>
            </p>

            <div className="space-y-3">
              <button
                onClick={() => handleStatusUpdate("completed")}
                disabled={updatingStatus}
                className="flex items-center w-full p-3 rounded-md hover:bg-gray-100 transition-colors"
              >
                <Check className="text-green-500 mr-3" size={20} />
                <span>Completed</span>
              </button>

              <button
                onClick={() => handleStatusUpdate("pending")}
                disabled={updatingStatus}
                className="flex items-center w-full p-3 rounded-md hover:bg-gray-100 transition-colors"
              >
                <Clock className="text-yellow-500 mr-3" size={20} />
                <span>Pending</span>
              </button>

              <button
                onClick={() => handleStatusUpdate("replied")}
                disabled={updatingStatus}
                className="flex items-center w-full p-3 rounded-md hover:bg-gray-100 transition-colors"
              >
                <MailCheck className="text-blue-500 mr-3" size={20} />
                <span>Replied</span>
              </button>
            </div>

            {updatingStatus && (
              <div className="mt-4 text-center text-sm text-gray-500">
                Updating status...
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-blue-600" />
            Contact Submissions
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and review all contact form submissions
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto mt-4 md:mt-0">
          <button
            onClick={() => setExportMenuOpen(!exportMenuOpen)}
            className="relative px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 text-sm hover:bg-gray-50"
          >
            <Download className="h-4 w-4" />
            Export
            {exportMenuOpen && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10 py-1">
                <button
                  onClick={() => token && downloadContacts(token, "csv")}
                  disabled={!token}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    !token ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  Export as CSV
                </button>

                <button
                  onClick={() => token && downloadContacts(token, "excel")}
                  disabled={!token}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    !token ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  Export as Excel
                </button>

                <button
                  onClick={() => {
                    if (token) {
                      downloadContacts(token, "pdf");
                    } else {
                      console.error("No token found!");
                    }
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Download PDF
                </button>
              </div>
            )}
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 text-sm hover:bg-gray-50"
          >
            <Filter className="h-4 w-4" />
            Filters
            {showFilters ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={handleRefresh}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            title="Refresh"
          >
            <RefreshCw
              className={`h-5 w-5 text-gray-600 ${
                loading ? "animate-spin" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Expanded Filters */}
      {showFilters && (
        <div className="bg-gray-50 p-4 rounded-lg mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.status}
              onChange={(e) => handleStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="replied">Replied</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.sort}
              onChange={(e) => handleSort(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">By Name (A-Z)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search contacts..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filters.search}
                onChange={handleSearch}
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
          <p className="text-lg text-gray-700 mb-2">Error loading contacts</p>
          <p className="text-sm text-gray-500 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Inbox className="h-12 w-12 text-gray-400 mb-4" />
          <p className="text-lg text-gray-700 mb-2">No contacts found</p>
          <p className="text-sm text-gray-500">
            {contacts.length > 0
              ? "Try adjusting your search or filters"
              : "No contact submissions have been received yet"}
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company & Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Country
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((contact) => (
                  <tr
                    key={contact.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {contact.fullName}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {contact.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 flex items-center gap-1">
                        <Building className="h-4 w-4 text-gray-400" />
                        {contact.companyName || "Not specified"}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <Briefcase className="h-4 w-4 text-gray-400" />
                        {contact.jobTitle || "Not specified"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 line-clamp-2 max-w-xs">
                        {contact.country}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        {dayjs(contact.submissionDate).format("MMM D, YYYY")}{" "}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusBadgeClass(
                          contact.status
                        )}`}
                      >
                        {contact.status || "New"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(contact)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleOpenStatusUpdate(contact)}
                          className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-100"
                          title="Update Status"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
              <div className="text-sm text-gray-500">
                Showing {indexOfFirstItem + 1} to{" "}
                {Math.min(indexOfLastItem, filteredContacts.length)} of{" "}
                {filteredContacts.length} entries
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-2 rounded-md flex items-center gap-1 text-sm ${
                    currentPage === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded-md text-sm ${
                        currentPage === page
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-2 rounded-md flex items-center gap-1 text-sm ${
                    currentPage === totalPages
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Contact Details Modal */}
      {selectedContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b p-6">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Contact Details
              </h3>
              <button
                onClick={handleCloseDetails}
                className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 h-14 w-14 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {selectedContact.fullName}
                    </h4>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {selectedContact.email}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Building className="h-4 w-4" />
                    Company & Role
                  </h4>
                  <p className="text-base text-gray-900">
                    {selectedContact.companyName || "Not specified"}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedContact.jobTitle || "Not specified"}
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location
                  </h4>
                  <p className="text-base text-gray-900">
                    {selectedContact.country}
                  </p>
                  {selectedContact.mobileNumber && (
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedContact.mobileNumber}
                    </p>
                  )}
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Submitted
                  </h4>
                  <p className="text-base text-gray-900">
                    {dayjs(selectedContact.submissionDate).fromNow()}
                  </p>
                  {selectedContact.status && (
                    <span
                      className={`mt-2 inline-block px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusBadgeClass(
                        selectedContact.status
                      )}`}
                    >
                      {selectedContact.status}
                    </span>
                  )}
                </div>

                <div className="md:col-span-2 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Project Description
                  </h4>
                  <p className="text-base text-gray-900 whitespace-pre-wrap">
                    {selectedContact.projectDescription}
                  </p>
                </div>
              </div>
            </div>
            <div className="border-t p-6 flex justify-end gap-3">
              <a
                href={`mailto:${selectedContact.email}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Reply
                </button>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContactList;
