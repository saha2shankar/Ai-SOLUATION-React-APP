import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  MessageCircle,
  Globe,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner";
import { sendContactRequest } from "../services/contactService";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    jobTitle: "",
    jobDescription: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeField, setActiveField] = useState("");

  const countries = [
    "United Kingdom",
    "Nepal",
    "United States",
    "China",
    "United Arab Emirates",
    "Saudi Arabia",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
    "Egypt",
    "Jordan",
    "Lebanon",
    "Morocco",
    "Tunisia",
    "Algeria",
    "Libya",
    "Germany",
    "France",
    "Canada",
    "Australia",
    "India",
    "Pakistan",
    "Bangladesh",
    "Other",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare data for API
      const contactData = {
        email: formData.email,
        mobileNumber: formData.phone,
        country: formData.country,
        jobTitle: formData.jobTitle,
        projectDescription: formData.jobDescription,
        fullName: formData.name,
        companyName: formData.company,
      };

      // Send request using our service
      const response = await sendContactRequest(contactData);

      if (response.status === "success") {
        setIsSubmitted(true);
        toast.success(
          response.message || "Your inquiry has been sent successfully!"
        );

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          country: "",
          jobTitle: "",
          jobDescription: "",
        });
      } else {
        // Show error message
        toast.error(
          response.message || "Failed to send your inquiry. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Message Sent Successfully!
              </h2>
              <p className="text-lg text-gray-600 mb-2">
                Thank you for reaching out to AI-Solutions. Your inquiry has
                been received.
              </p>
              <p className="text-gray-500">
                Our team will review your request and get back to you within 24
                hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setIsSubmitted(false)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Submit Another Inquiry
              </Button>
              <Button variant="outline">Return to Home</Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 -right-20 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <section>
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
              Contact Us
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Whether you have questions about our AI solutions, pricing, or
              want a demo, our team in Sunderland and Nepal is ready to assist.
            </p>
          </div>
        </section>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information - Left Side */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MessageCircle className="h-6 w-6 text-blue-600 mr-2" />
                Get In Touch
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4 group p-4  bg-white/70 backdrop-blur-sm border border-gray-100">
                  <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      Email
                    </h4>
                    <p className="text-gray-600">info@ai-solutions.com</p>
                    <p className="text-gray-600">sales@ai-solutions.com</p>{" "}
                  </div>
                </div>

                <div className="flex items-start space-x-4 group p-4 bg-white/70 backdrop-blur-sm border border-gray-100">
                  <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      Phone
                    </h4>
                    <p className="text-gray-600">
                      +44 191 123 4567 (Sunderland)
                    </p>
                    <p className="text-gray-600">+977 1 123 4567 (Nepal)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group p-4 bg-white/70 backdrop-blur-sm border border-gray-100">
                  <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      Offices
                    </h4>
                    <p className="text-gray-600">
                      Sunderland HQ
                      <br />
                      Innovation Park, Sunderland, UK
                    </p>
                    <p className="text-gray-600 mt-2">
                      Nepal Office
                      <br />
                      TechHub Building, Kathmandu, Nepal
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-600 p-6 text-white">
              <h4 className="text-lg font-semibold mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Business Hours
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Monday - Thursday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday</span>
                  <span>9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="lg:col-span-3">
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-8 bg-white p-8 shadow-lg border border-gray-100"
            >
              <div className="mb-5">
                <h3 className="text-3xl font-bold text-gray-900">
                  🚀 Start Your Project
                </h3>
              </div>
              <p className="mt-2 text-gray-600">
                Fill out the form below and our team will get back to you within
                24 hours.
              </p>
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-700"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    onFocus={() => setActiveField("name")}
                    onBlur={() => setActiveField("")}
                    required
                    placeholder="John Doe"
                    className={`w-full border px-3 py-2 text-sm text-gray-900 
          shadow-sm placeholder:text-gray-400 transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
            activeField === "name"
              ? "ring-2 ring-blue-500 border-blue-500"
              : "border-gray-300"
          }`}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-700"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    onFocus={() => setActiveField("email")}
                    onBlur={() => setActiveField("")}
                    required
                    placeholder="your.email@company.com"
                    className={`w-full border px-3 py-2 text-sm text-gray-900 
          shadow-sm placeholder:text-gray-400 transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
            activeField === "email"
              ? "ring-2 ring-blue-500 border-blue-500"
              : "border-gray-300"
          }`}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-sm font-medium text-gray-700"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    onFocus={() => setActiveField("phone")}
                    onBlur={() => setActiveField("")}
                    required
                    placeholder="+971 50 123 4567"
                    className={`w-full border px-3 py-2 text-sm text-gray-900 
          shadow-sm placeholder:text-gray-400 transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
            activeField === "phone"
              ? "ring-2 ring-blue-500 border-blue-500"
              : "border-gray-300"
          }`}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="company"
                    className="text-sm font-medium text-gray-700"
                  >
                    Company Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      handleInputChange("company", e.target.value)
                    }
                    onFocus={() => setActiveField("company")}
                    onBlur={() => setActiveField("")}
                    required
                    placeholder="Your company name"
                    className={`w-full border px-3 py-2 text-sm text-gray-900 
          shadow-sm placeholder:text-gray-400 transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
            activeField === "company"
              ? "ring-2 ring-blue-500 border-blue-500"
              : "border-gray-300"
          }`}
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="country"
                    className="text-sm font-medium text-gray-700"
                  >
                    Country
                  </Label>

                  <Select
                    onValueChange={(value) =>
                      handleInputChange("country", value)
                    }
                  >
                    <SelectTrigger
                      id="country"
                      className={`flex items-center justify-between w-full  border bg-white px-3 py-2.5 text-sm text-gray-900 
      shadow-sm transition-all duration-300 
      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
      ${
        activeField === "country"
          ? "ring-2 ring-blue-500 border-blue-500"
          : "border-gray-300"
      }`}
                      onFocus={() => setActiveField("country")}
                      onBlur={() => setActiveField("")}
                    >
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <SelectValue placeholder="Select your country" />
                      </div>
                    </SelectTrigger>

                    <SelectContent className="bg-white max-h-60 overflow-y-auto rounded-lg shadow-lg border border-gray-200">
                      {countries.map((country) => (
                        <SelectItem
                          key={country}
                          value={country}
                          className="bg-white text-sm px-3 py-2 hover:bg-blue-50 cursor-pointer"
                        >
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="jobTitle"
                    className="text-sm font-medium text-gray-700"
                  >
                    Job Title
                  </Label>
                  <Input
                    id="jobTitle"
                    type="text"
                    value={formData.jobTitle}
                    onChange={(e) =>
                      handleInputChange("jobTitle", e.target.value)
                    }
                    onFocus={() => setActiveField("jobTitle")}
                    onBlur={() => setActiveField("")}
                    placeholder="Your job title"
                    className={`w-full border px-3 py-2 text-sm text-gray-900 
          shadow-sm placeholder:text-gray-400 transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
            activeField === "jobTitle"
              ? "ring-2 ring-blue-500 border-blue-500"
              : "border-gray-300"
          }`}
                  />
                </div>
              </div>

              {/* Project Description */}
              <div className="space-y-2">
                <Label
                  htmlFor="jobDescription"
                  className="text-sm font-medium text-gray-700"
                >
                  Project Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="jobDescription"
                  value={formData.jobDescription}
                  onChange={(e) =>
                    handleInputChange("jobDescription", e.target.value)
                  }
                  onFocus={() => setActiveField("jobDescription")}
                  onBlur={() => setActiveField("")}
                  placeholder="Tell us about your project requirements, timeline, budget..."
                  className={`w-full min-h-32 border px-3 py-2 text-sm text-gray-900 
        shadow-sm placeholder:text-gray-400 transition-all duration-300 
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        ${
          activeField === "jobDescription"
            ? "ring-2 ring-blue-500 border-blue-500"
            : "border-gray-300"
        }`}
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full py-3 text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md"
                disabled={isSubmitting}
                size="lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
