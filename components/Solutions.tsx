import { useRef } from "react";
import {
  MessageCircle,
  Zap,
  BarChart3,
  Puzzle,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Solutions() {
  const sectionRef = useRef(null);
  const solutions = [
    {
      icon: MessageCircle,
      title: "AI-Powered Virtual Assistant",
      description:
        "Empower employees with an intelligent assistant that instantly answers queries, streamlines support, and boosts productivity across the workplace.",
      cta: "Learn More",
      image:
        "https://www.liveagent.com/app/uploads/2025/02/ai-chatbot-working-with-computer-1-scaled.jpeg",
    },
    {
      icon: Zap,
      title: "Affordable AI Prototyping",
      description:
        "Turn concepts into working prototypes quickly and cost-effectively. Our AI-driven prototyping tools help you test, refine, and scale solutions faster.",
      cta: "See How It Works",
      image:
        "https://public-images.interaction-design.org/tags/td-mockups-paper-prototype.jpg",
    },
    {
      icon: BarChart3,
      title: "Predictive Insights & Analytics",
      description:
        "Leverage AI-powered analytics to forecast trends, identify risks early, and make smarter, data-driven business decisions.",
      cta: "Explore Analytics",
      image:
        "https://www.cio.com/wp-content/uploads/2025/08/228901-0-87488500-1756415956-maxim-hopman-fiXLQXAhCfk-unsplash.jpg?quality=50&strip=all",
    },
    {
      icon: Puzzle,
      title: "Custom AI Solutions",
      description:
        "Every business is unique. We design AI solutions tailored to your workflows and industry needs, ensuring secure, scalable, and impactful results.",
      cta: "Request Consultation",
      image:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  const usps = [
    {
      title: "Affordable Innovation",
      description: "Cutting-edge AI tools at competitive pricing",
    },
    {
      title: "Rapid Implementation",
      description: "Get prototypes and solutions working in record time",
    },
    {
      title: "Scalable & Secure",
      description: "Grow with confidence with enterprise-level security",
    },
    {
      title: "Intelligent Automation",
      description: "Reduce repetitive tasks and boost employee productivity",
    },
  ];

  return (
    <div ref={sectionRef} className="bg-gradient-to-b from-white to-blue-50/30">
      {/* Hero Section */}
      <section>
        <div className="text-center mb-16 mt-10 lg:mt-20 px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
            Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Transform Your Business with Our AI Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From AI virtual assistants to predictive analytics, our solutions
            are designed to drive efficiency, innovation, and growth in your
            organization.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const IconComponent = solution.icon;
              return (
                <Card
                  key={index}
                  className={`group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-fade-in-up animation-delay-${
                    index * 200
                  }`}
                >
                  <div className="overflow-hidden">
                    <ImageWithFallback
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors duration-300">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">
                        {solution.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 text-base">
                      {solution.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="link"
                      className="p-0 text-blue-600 group-hover:text-blue-700 transition-colors duration-300 flex items-center"
                    >
                      {solution.cta} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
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

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.05);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 0.8;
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

        .animation-delay-800 {
          animation-delay: 0.8s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-3000 {
          animation-delay: 3s;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
