import { useState } from "react";
import { NavigationService, ROUTES } from "../routes";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { loginUser } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeField, setActiveField] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    let isValid = true;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      if (response.status === "success" && response.data) {
        // Use AuthContext login function
        login(response.data.token, response.data.user);

        // Show success message
        toast.success("Login successful!");

        // Redirect to dashboard
        setTimeout(() => {
          NavigationService.navigate(ROUTES.DASHBOARD);
        }, 1000);
      } else {
        // Show error message
        toast.error(
          response.message || "Login failed. Please check your credentials."
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-[35%_65%] grid-cols-1">
      {/* Left side - form */}
      <div className="flex justify-center items-start p-6 md:p-2 bg-white">
        <div className="flex flex-col w-full max-w-[420px]">
          <div
            className="flex items-center space-x-2 cursor-pointer group mt-10"
            onClick={() => NavigationService.navigate(ROUTES.HOME)}
          >
            <img
              src="https://static.vecteezy.com/system/resources/previews/032/505/082/non_2x/artificial-intelligence-icon-design-free-png.png"
              alt="logo"
              className="h-16"
            />
            <span className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              AI-Solutions
            </span>
          </div>

          <p className="text-[28px] font-semibold mt-10">let's Login</p>
          <p className="font-normal text-[12px] text-[#848484] mt-1 mb-2">
            Please enter the detail to get in
          </p>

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
          <div className="space-y-2 mt-3">
            <Label
              htmlFor="Password"
              className="text-sm font-medium text-gray-700"
            >
              Password <span className="text-red-500">*</span>
            </Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              onFocus={() => setActiveField("password")}
              onBlur={() => setActiveField("")}
              required
              placeholder="enter your password"
              className={`w-full border px-3 py-2 text-sm text-gray-900 
          shadow-sm placeholder:text-gray-400 transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
            activeField === "password"
              ? "ring-2 ring-blue-500 border-blue-500"
              : "border-gray-300"
          }`}
            />
          </div>
          <div className="flex justify-between items-center mt-2 mb-4">
            <div>
              <input type="checkbox" className="mr-2 " />
              <label htmlFor="Remember Me">Remember Me</label>
            </div>
            <a className="text-brand-primary" href="#">
              Forgot Password?
            </a>
          </div>

          <form onSubmit={handleSubmit}>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
            <Button
              type="submit"
              className="w-full bg-[#1477B4] hover:bg-[#00496B]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "LOGGING IN..." : "LOGIN"}
            </Button>
          </form>
          {/* <div className="flex mt-4 justify-center md:justify-start">
            <p>Already Have an Account?</p>
            <a href="/" className="text-brand-primary ml-2">
              Register
            </a>
          </div> */}
        </div>
      </div>

      {/* Right side - background with content */}
      <div
        className="md:flex w-full h-screen bg-cover bg-center sticky top-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://fidulex.ch/wp-content/uploads/2023/09/societe-anonyme-suisse.jpg')`,
        }}
      >
        <div className="flex flex-col justify-between items-end h-full w-full p-10">
          {/* Top content */}
          <div className="text-right max-w-[600px]">
            <p className="font-semibold text-[32px] sm:text-[38px] text-white">
              Your Business. Your Innovation. Your AI-Solutions.
            </p>
            <div className="flex justify-end mt-2">
              <div className="bg-[#FFB806] w-[100px] h-[4px]"></div>
            </div>
            <p className="mt-6 text-[14px] text-white">
              AI-Solutions empowers industries with cutting-edge AI tools — from
              automation to insights — helping you accelerate design,
              engineering, and innovation in one intelligent platform.
            </p>
          </div>

          {/* Bottom testimonial box */}
          <div className="max-w-[540px] w-full bg-white mt-6 flex flex-col sm:flex-row p-6 md:p-10 shadow-lg gap-6 items-center">
            {/* Profile Image with Quote Icon */}
            <div className="relative w-[130px] h-[130px] flex-shrink-0 mx-auto sm:mx-0">
              <img
                src="https://www.findtherightclick.com/wp-content/uploads/2017/07/Matt-T-Testimonial-pic.jpg"
                alt="Profile picture of Hemanta Jung Karki"
                className="w-full h-full rounded-2xl object-cover"
              />

              <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 bg-[#1477B4] text-white w-8 h-8 flex items-center justify-center rounded-full text-[30px] font-bold">
                "
              </div>
            </div>

            {/* Testimonial Text */}
            <div className="flex-1 flex flex-col justify-center text-center sm:text-left">
              <p className="text-[#FFB806] mb-1">⭐⭐⭐⭐⭐</p>
              <p className="text-[18px] font-medium mb-2">Bibeeek Sharma</p>
              <p className="text-[14px] font-normal text-[#848484] mb-2">
                AI-Solutions simplified our operations and gave us real-time
                insights. The platform is easy to use and adapts quickly to our
                needs. It’s a true game-changer for our business!
              </p>
              <p className="text-[14px] font-semibold text-[#5D5D5D] italic">
                CTO, NextGen Tech Pvt. Ltd
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
