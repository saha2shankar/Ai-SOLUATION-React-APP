import { CONTACT_ENDPOINT } from "../constants/api";

// Contact form data interface
export interface ContactFormData {
  email: string;
  mobileNumber: string;
  country: string;
  jobTitle: string;
  projectDescription: string;
  fullName: string;
  companyName: string;
}

// Response interface
export interface ContactResponse {
  status: "success" | "failed";
  message: string;
}

/**
 * Sends contact form data to the API
 * @param data Contact form data
 * @returns Promise with the API response
 */
export const sendContactRequest = async (
  data: ContactFormData
): Promise<ContactResponse> => {
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error sending contact request:", error);
    return {
      status: "failed",
      message: "Failed to send request. Please try again later.",
    };
  }
};
