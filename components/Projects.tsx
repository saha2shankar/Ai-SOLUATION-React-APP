import React, { useState, useEffect, useRef } from "react";
import {
  Star,
  ExternalLink,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const projectsRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: "AI Employee Support Platform - WorkEase",
      client: "WorkEase Solutions",
      description:
        "An AI-powered employee support system providing instant answers, automated ticket resolution, and HR query handling to improve workplace productivity.",
      image:
        "https://tsdev-ts.s3.amazonaws.com/wp-content/uploads/2019/03/23121314/images.hrtechnologist.comai_in_the_workplace_5c7e4-d93b44a46722fa18e20523b89e9ff686acae7da9.jpg",
      technologies: ["React", "Node.js", "TensorFlow", "AWS"],
      duration: "5 months",
      teamSize: "7 developers",
      rating: 5,
      feedback:
        "AI-Solutions transformed our employee support process. The AI assistant reduced workload, improved response times, and made our HR team far more efficient.",
      clientName: "Emily Carter",
      clientRole: "Head of HR, WorkEase Solutions",
      results: [
        { metric: "60%", label: "Ticket Resolution Faster" },
        { metric: "45%", label: "HR Workload Reduced" },
        { metric: "98%", label: "Employee Satisfaction" },
      ],
    },
    {
      title: "Rapid AI Prototyping Suite - InnovateX",
      client: "InnovateX Labs",
      description:
        "Affordable prototyping tools powered by AI to help teams design, test, and iterate solutions at lightning speed without high upfront costs.",
      image:
        "https://hlhrapid.com/wp-content/uploads/2023/07/product-development-team.jpg",
      technologies: ["Next.js", "Python", "FastAPI", "PostgreSQL"],
      duration: "4 months",
      teamSize: "6 developers",
      rating: 4.9,
      feedback:
        "The prototyping platform cut our product development cycle in half. AI-Solutions delivered a flexible and cost-effective toolset we use daily.",
      clientName: "Daniel Roberts",
      clientRole: "CTO, InnovateX Labs",
      results: [
        { metric: "50%", label: "Faster Prototyping" },
        { metric: "35%", label: "Cost Savings" },
        { metric: "2x", label: "Innovation Speed" },
      ],
    },
    {
      title: "Predictive Analytics Platform - HealthFirst",
      client: "HealthFirst Hospitals",
      description:
        "A predictive analytics solution for patient data, enabling hospitals to forecast demand, optimize staff allocation, and detect risks earlier.",
      image:
        "https://www.scnsoft.com/healthcare/medical-data-analytics/cover-health-data-analytics.svg",
      technologies: ["Angular", "Python", "Scikit-learn", "Azure"],
      duration: "6 months",
      teamSize: "9 developers",
      rating: 4.8,
      feedback:
        "With AI-Solutions’ predictive analytics, we forecast patient needs more accurately and reduce staff stress. The impact on patient care is incredible.",
      clientName: "Dr. Olivia Wong",
      clientRole: "Chief Medical Officer, HealthFirst Hospitals",
      results: [
        { metric: "40%", label: "Better Forecast Accuracy" },
        { metric: "30%", label: "Reduced Staff Overload" },
        { metric: "25%", label: "Improved Patient Outcomes" },
      ],
    },
  ];

  // Auto-advance projects
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveProject((prevIndex) =>
        prevIndex === projects.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects.length]);

  const nextProject = () => {
    setActiveProject(
      activeProject === projects.length - 1 ? 0 : activeProject + 1
    );
    setIsAutoPlaying(false);
  };

  const prevProject = () => {
    setActiveProject(
      activeProject === 0 ? projects.length - 1 : activeProject - 1
    );
    setIsAutoPlaying(false);
  };

  const goToProject = (index: number) => {
    setActiveProject(index);
    setIsAutoPlaying(false);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 -right-20 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <section>
          <div className="text-center">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
              Success Stories
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Impactful Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover how we've transformed businesses across industries with
              our innovative solutions and dedicated expertise.
            </p>
          </div>
        </section>
        {/* Project Carousel */}
        <div className="relative mt-10">
          {/* Navigation Arrows */}
          <button
            onClick={prevProject}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-20 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:text-blue-600 hidden lg:block"
            aria-label="Previous project"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextProject}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-20 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:text-blue-600 hidden lg:block"
            aria-label="Next project"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Projects Container */}
          <div className="space-y-12 lg:space-y-0" ref={projectsRef}>
            {projects.map((project, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-in-out ${
                  index === activeProject
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95 absolute inset-0"
                }`}
              >
                <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Project Image */}
                    <div className="relative group">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-80 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      {/* Results overlay */}
                      <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">
                          Key Results:
                        </h4>
                        <div className="grid grid-cols-3 gap-2">
                          {project.results.map((result, i) => (
                            <div key={i} className="text-center">
                              <div className="text-lg font-bold text-blue-600">
                                {result.metric}
                              </div>
                              <div className="text-xs text-gray-600">
                                {result.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="p-8">
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-center justify-between mb-2">
                          <Badge
                            variant="secondary"
                            className="mb-2 animate-fade-in"
                          >
                            {project.client}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            {renderStars(project.rating)}
                            <span className="ml-2 text-sm text-gray-600">
                              {project.rating}/5
                            </span>
                          </div>
                        </div>
                        <CardTitle className="text-2xl mb-2 animate-fade-in animation-delay-100">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-lg animate-fade-in animation-delay-200">
                          {project.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="p-0">
                        {/* Technologies */}
                        <div className="mb-6 animate-fade-in animation-delay-300">
                          <h4 className="text-sm text-gray-700 mb-2">
                            Technologies Used:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge
                                key={techIndex}
                                variant="outline"
                                className="transition-all duration-300 hover:bg-blue-50 hover:text-blue-700"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Project Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-6 animate-fade-in animation-delay-400">
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>{project.duration}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Users className="h-4 w-4" />
                            <span>{project.teamSize}</span>
                          </div>
                        </div>

                        {/* Client Feedback */}
                        <div className="bg-gray-50 p-4 rounded-lg mb-6 animate-fade-in animation-delay-500">
                          <Quote className="h-6 w-6 text-blue-200 mb-2" />
                          <p className="text-gray-700 italic mb-3">
                            "{project.feedback}"
                          </p>
                          <div>
                            <p className="text-sm text-gray-900 font-medium">
                              {project.clientName}
                            </p>
                            <p className="text-xs text-gray-600">
                              {project.clientRole}
                            </p>
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full animate-fade-in animation-delay-600 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Case Study
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToProject(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === activeProject
                    ? "w-8 bg-blue-600"
                    : "w-3 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {[
            { value: "98%", label: "Client Satisfaction" },
            { value: "150+", label: "Projects Completed" },
            { value: "40%", label: "Average Efficiency Gain" },
            { value: "100%", label: "On-Time Delivery" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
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

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-fade-in {
          animation: fadeIn 0.7s ease-out forwards;
          opacity: 0;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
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
      `}</style>
    </section>
  );
}
