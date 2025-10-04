import { ArrowRight, Code, Zap, Shield, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useEffect, useState } from "react";
import { Testimonials } from "./Testimonials";

export function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
  }, []);

  const usps = [
    {
      title: "AI-Driven Assistance",
      description:
        " Empower your workforce with intelligent AI assistants that enhance productivity and streamline workflows. ",
    },
    {
      title: "Affordable Prototyping",
      description:
        " Quickly develop and test AI solutions without heavy upfront investments, making innovation accessible for all businesses. ",
    },
    {
      title: "Human-Centered Design",
      description:
        "Every solution is built to enhance the digital employee experience, supporting people and workflows in smarter ways.",
    },
    {
      title: "Secure & Scalable",
      description:
        "Our platforms are globally scalable and enterprise-ready, ensuring data security and reliable performance.",
    },
  ];
  const industries = [
    {
      name: "Manufacturing",
      description:
        "Optimize workflows and enable predictive maintenance with AI-powered solutions tailored for manufacturing operations.",
      example:
        "AI-Solutions’ quality control assistant reduced product defects by 35% at AutoMakers Inc.",
    },
    {
      name: "IT Services",
      description:
        "Enhance employee support and automate ticketing processes with intelligent virtual assistants.",
      example:
        "Our AI assistant cut IT support ticket resolution time by 40% at TechCorp.",
    },
    {
      name: "Retail",
      description:
        "Leverage AI-driven customer engagement and analytics to boost sales and improve shopping experiences.",
      example:
        "Personalized AI recommendations increased sales by 28% at FashionRetail Co.",
    },
    {
      name: "Healthcare",
      description:
        "Provide actionable data insights and digital assistant support to healthcare staff for faster, accurate decision-making.",
      example:
        "AI-powered diagnostics reduced analysis time by 50% at MedCenter.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex-grow flex items-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 pt-24 pb-16">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-0 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          <div className="absolute -bottom-40 left-20 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-3xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in-up">
                Shaping the Future of Work with{" "}
                <span className="text-brand-secondary">
                  AI-Powered Employee Experience
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
                AI-Solutions helps industries accelerate design, engineering,
                and innovation with intelligent assistants and affordable AI
                prototyping—secure, human-centered, and scalable for the future
                of work.
              </p>

              {/* Key Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in-up animation-delay-400">
                <div className="flex items-center justify-center lg:justify-start space-x-2">
                  <Zap className="h-5 w-5 text-brand-secondary" />
                  <span className="text-gray-700">Rapid Prototyping</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-2">
                  <Code className="h-5 w-5 text-brand-secondary" />
                  <span className="text-gray-700">AI-Driven Assistance</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-2">
                  <Shield className="h-5 w-5 text-brand-secondary" />
                  <span className="text-gray-700">Secure & Scalable</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
                <Button
                  size="lg"
                  className="flex items-center bg-brand-secondary hover:bg-brand-accent text-white"
                >
                  Get Started Today <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" className="border-gray-300">
                  Explore Our Solutions
                </Button>
              </div>
            </div>

            {/* Animated Illustration */}
            <div className="relative animate-float">
              <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1080&q=80"
                  alt="AI assistant with digital interface"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />

                {/* Floating elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-100 rounded-2xl shadow-lg flex items-center justify-center animate-pulse animation-delay-1000">
                  <div className="text-blue-600 text-sm font-medium">
                    AI Virtual Assistant
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-purple-100 rounded-2xl shadow-lg flex items-center justify-center animate-pulse animation-delay-2000">
                  <div className="text-purple-600 text-sm font-medium">
                    Code Generator
                  </div>
                </div>

                <div className="absolute top-1/2 -left-10 w-24 h-24 bg-indigo-100 rounded-2xl shadow-lg flex items-center justify-center animate-pulse animation-delay-3000">
                  <div className="text-indigo-600 text-xs font-medium text-center">
                    AI Prototyping
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Our Solutions Stand Out
            </h2>
            <p className="text-xl text-gray-600">
              We combine cutting-edge technology with practical business
              applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {usps.map((usp, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-all duration-300 group animate-fade-in-up animation-delay-200"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {usp.title}
                </h3>
                <p className="text-gray-600">{usp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Solutions Tailored for Your Industry
            </h2>
            <p className="text-xl text-gray-600">
              Our AI solutions adapt to your specific industry challenges and
              opportunities
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4">
              <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
                {industries.map((industry, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`px-6 py-3 rounded-xl text-left whitespace-nowrap lg:whitespace-normal transition-all duration-300 ${
                      activeTab === index
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {industry.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:w-3/4 bg-white rounded-2xl p-6 lg:p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {industries[activeTab].name}
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                {industries[activeTab].description}
              </p>
              <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-blue-500 ">
                <p className="text-gray-700">
                  "{industries[activeTab].example}"
                </p>
              </div>

              <div className="mt-8">
                <Button className="bg-blue-600 hover:bg-brand-accent text-white">
                  Explore {industries[activeTab].name} Solutions
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <Testimonials></Testimonials>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }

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

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
