import {
  CONTACTS_ENDPOINT,
  DASHBOARD_ENDPOINT,
  USER_ENDPOINT,
} from "../constants/api";

// Contact submission interface
export interface ContactSubmission {
  id: number;
  email: string;
  mobileNumber: string;
  country: string;
  jobTitle: string;
  projectDescription: string;
  fullName: string;
  companyName?: string;
  status?: string;
  submissionDate: string; // <-- add this
}

// API response interface
export interface ContactsResponse {
  status: string;
  message: string;
  data: ContactSubmission[];
}

// Contact submission interface
export interface Users {
  id: number;
  email: string;
  fullName: string;
  mobileNo: string;
  address: string;
}

// API response interface
export interface UserResponse {
  status: string;
  message: string;
  data: Users[];
}
export interface DashboardData {
  totalUsers: number;
  totalContacts: number;
}

export interface DashboardDataResponse {
  status: string;
  message: string;
  data: DashboardData;
}

export const getDashboardData = async (
  token: string
): Promise<DashboardDataResponse> => {
  try {
    const response = await fetch(DASHBOARD_ENDPOINT, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw error;
  }
};

/**
 * Fetches all contact form submissions from the API
 * @param token JWT token for authentication
 * @returns Promise with the API response containing contact submissions
 */
export const getContactSubmissions = async (
  token: string
): Promise<ContactsResponse> => {
  try {
    const response = await fetch(CONTACTS_ENDPOINT, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching contact submissions:", error);
    throw error;
  }
};

/**
 * Fetches all contact form submissions from the API
 * @param token JWT token for authentication
 * @returns Promise with the API response containing contact submissions
 */
export const getAllUser = async (token: string): Promise<UserResponse> => {
  try {
    const response = await fetch(USER_ENDPOINT, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

/**
 * Downloads contact submissions as a file (Excel, PDF, or CSV)
 * @param token JWT token for authentication
 * @param format File format: "excel", "pdf", "csv"
 */
export const downloadContacts = async (
  token: string,
  format: "excel" | "pdf" | "csv"
): Promise<void> => {
  try {
    const endpoints: Record<string, string> = {
      excel: `${CONTACTS_ENDPOINT}/excel-download`,
      pdf: `${CONTACTS_ENDPOINT}/pdf-download`,
      csv: `${CONTACTS_ENDPOINT}/csv-download`,
    };

    const response = await fetch(endpoints[format], {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "*/*",
      },
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download =
      format === "excel"
        ? "contacts.xlsx"
        : format === "pdf"
        ? "contacts.pdf"
        : "contacts.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error(`Error downloading ${format} file:`, error);
    throw error;
  }
};
import axios from "axios";

export interface MonthlyContacts {
  month: number;
  totalContacts: number;
}

export interface MonthlyContactsResponse {
  status: string;
  message: string;
  data: MonthlyContacts[];
}

export const getMonthlyContacts = async (
  token: string
): Promise<MonthlyContacts[]> => {
  const response = await axios.get<MonthlyContactsResponse>(
    `${DASHBOARD_ENDPOINT}monthly-contact-stats`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (response.data.status !== "success") {
    throw new Error(
      response.data.message || "Failed to fetch monthly contacts"
    );
  }

  return response.data.data; // return only the array
};

/**
 * Updates the status of a contact submission
 * @param token JWT token for authentication
 * @param contactId ID of the contact to update
 * @param status New status value (Completed, Pending, Replied)
 * @returns Promise with the API response
 */
export const updateContactStatus = async (
  token: string,
  contactId: number,
  status: string
): Promise<{ status: string; message: string; data: string }> => {
  try {
    const response = await fetch(
      `${CONTACTS_ENDPOINT}/update-status?id=${contactId}&status=${status}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error updating contact status:", error);
    throw error;
  }
};
