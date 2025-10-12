import {
  Monitor,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  Github,
} from "lucide-react";

import { ROUTES, NavigationService } from "../routes";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="https://static.vecteezy.com/system/resources/previews/032/505/082/non_2x/artificial-intelligence-icon-design-free-png.png"
                alt="logo"
                className="h-14"
              />
              <span className="text-xl">Al-Solutions</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Innovative software solutions for modern businesses. We transform
              ideas into reality through cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Mobile Apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Cloud Solutions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Data Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Cybersecurity
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  AI & ML
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  onClick={() => NavigationService.navigate(ROUTES.SERVICES)}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  onClick={() =>
                    NavigationService.navigate(ROUTES.SUCCESS_STORIES)
                  }
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  onClick={() =>
                    NavigationService.navigate(ROUTES.TESTIMONIALS)
                  }
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  onClick={() =>
                    NavigationService.navigate(ROUTES.NEWS_AND_EVENTS)
                  }
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Articles & Events
                </a>
              </li>
              <li>
                <a
                  onClick={() => NavigationService.navigate(ROUTES.GALLERY)}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  onClick={() => NavigationService.navigate(ROUTES.LOGIN)}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5" />
                <div>
                  <p>University of Sunderland</p>
                  <p>Building 3, Office 201</p>
                  <p>Sunderland, United Kingdom</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-blue-400" />
                <span>+971 4 123 4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-blue-400" />
                <span>info@al-solutions.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-blue-400" />
                <span>ISO Certified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Al-Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
