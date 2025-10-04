import React, { useState, useRef, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  ZoomIn,
  ExternalLink,
} from "lucide-react";

// Define types for gallery items
interface GalleryItem {
  id: number;
  title: string;
  category: string;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  description: string;
}

const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  // Sample gallery items - replace with your actual projects
  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "AI-Powered Healthcare Diagnostics",
      category: "healthcare",
      type: "image",
      src: "https://media.istockphoto.com/id/936598820/photo/desktop-with-photography-equipment.jpg?s=2048x2048&w=is&k=20&c=zsHBKTDMSsOUDrPQsagAjQiOyi7VbeOueDyN6R8M-us=",
      description:
        "Revolutionary diagnostic system using deep learning algorithms to detect diseases with 99.7% accuracy.",
    },
    {
      id: 2,
      title: "Smart City Traffic Management",
      category: "urban",
      type: "image",
      src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1470&q=80",
      description:
        "AI system that reduces traffic congestion by 40% through predictive analytics and real-time adjustments.",
    },
    {
      id: 3,
      title: "Financial Fraud Detection",
      category: "finance",
      type: "video",
      src: "https://player.vimeo.com/video/370756449?h=3e8fec3598",
      thumbnail:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1415&q=80",
      description:
        "Real-time fraud detection system that has prevented over $2.3B in fraudulent transactions.",
    },
    {
      id: 4,
      title: "Retail Customer Behavior Analysis",
      category: "retail",
      type: "image",
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1470&q=80",
      description:
        "AI that analyzes customer behavior to optimize store layouts and increase sales by 27%.",
    },
    {
      id: 5,
      title: "Industrial Predictive Maintenance",
      category: "industrial",
      type: "image",
      src: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&w=1470&q=80",
      description:
        "Predictive maintenance solution that reduces equipment downtime by 65% in manufacturing facilities.",
    },
    {
      id: 6,
      title: "Autonomous Drone Delivery System",
      category: "logistics",
      type: "video",
      src: "https://player.vimeo.com/video/371085271?h=4f2b0d1b1c",
      thumbnail:
        "https://t4.ftcdn.net/jpg/03/14/92/75/360_F_314927575_yqFMAuXFTNC6gBflR2njRZ4bQb8dAb7y.jpg",
      description:
        "Fully autonomous delivery system that has completed over 50,000 successful deliveries.",
    },
    {
      id: 7,
      title: "Personalized Learning Platform",
      category: "education",
      type: "image",
      src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1470&q=80",
      description:
        "Adaptive learning system that personalizes educational content based on student performance.",
    },
    {
      id: 8,
      title: "Agricultural Yield Optimization",
      category: "agriculture",
      type: "image",
      src: "https://images.unsplash.com/photo-1609323169878-b57e5a78bb03?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description:
        "AI-powered system that increases crop yields by 35% through precise monitoring and analysis.",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "healthcare", name: "Healthcare" },
    { id: "finance", name: "Finance" },
    { id: "retail", name: "Retail" },
    { id: "industrial", name: "Industrial" },
    { id: "urban", name: "Smart Cities" },
    { id: "logistics", name: "Logistics" },
    { id: "education", name: "Education" },
    { id: "agriculture", name: "Agriculture" },
  ];

  const filteredItems: GalleryItem[] =
    selectedCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const openLightbox = (item: GalleryItem) => {
    setSelectedImage(item);
    if (item.type === "video") {
      setIsVideoPlaying(true);
    }
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsVideoPlaying(false);
  };

  const navigateImage = (direction: "next" | "prev") => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex(
      (item) => item.id === selectedImage.id
    );

    let newIndex;
    if (direction === "next") {
      newIndex = (currentIndex + 1) % filteredItems.length;
    } else {
      newIndex =
        (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    }

    const newItem = filteredItems[newIndex];
    setSelectedImage(newItem);
    setIsVideoPlaying(newItem.type === "video");
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") navigateImage("next");
        if (e.key === "ArrowLeft") navigateImage("prev");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, filteredItems]);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse-slower"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
            Gallery
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Explore Our AI Innovations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how our cutting-edge AI projects are transforming
            industries and driving real-world impact across healthcare, finance,
            retail, and more.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div
          ref={galleryRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl bg-gray-800 border border-gray-700 hover:border-blue-400 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: "fadeInUp 0.6s ease-out forwards",
                opacity: 0,
              }}
            >
              <div
                className="h-64 w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110 relative"
                style={{
                  backgroundImage: `url(${
                    item.type === "video" ? item.thumbnail : item.src
                  })`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {item.type === "video" ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-500">
                      <Play className="h-8 w-8 text-white fill-current ml-1" />
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-500">
                      <ZoomIn className="h-6 w-6 text-white" />
                    </div>
                  </div>
                )}
              </div>

              {/* Info */}
              <div
                className="p-5 absolute bottom-0 left-0 right-0 text-white transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
                }}
              >
                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-300 line-clamp-2">
                  {item.description}
                </p>
              </div>

              {/* Category Tag */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-gray-900/80 backdrop-blur-sm text-xs text-white rounded-full capitalize">
                  {item.category}
                </span>
              </div>

              <button
                onClick={() => openLightbox(item)}
                className="absolute inset-0 w-full h-full"
                aria-label={`View ${item.title}`}
              >
                <span className="sr-only">View details</span>
              </button>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-blue-400 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="h-8 w-8" />
            </button>

            <div className="relative max-w-6xl w-full max-h-full overflow-auto">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-2/3">
                  {selectedImage.type === "image" ? (
                    <img
                      src={selectedImage.src}
                      alt={selectedImage.title}
                      className="w-full h-auto rounded-xl shadow-2xl"
                    />
                  ) : (
                    <div className="relative pt-[56.25%] bg-black rounded-xl overflow-hidden">
                      <iframe
                        src={
                          isVideoPlaying
                            ? `${selectedImage.src}?autoplay=1`
                            : ""
                        }
                        className="absolute inset-0 w-full h-full"
                        frameBorder="0"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                        title={selectedImage.title}
                      ></iframe>

                      {!isVideoPlaying && (
                        <div
                          className="absolute inset-0 bg-cover bg-center flex items-center justify-center cursor-pointer"
                          style={{
                            backgroundImage: `url(${selectedImage.thumbnail})`,
                          }}
                          onClick={() => setIsVideoPlaying(true)}
                        >
                          <div className="w-24 h-24 bg-blue-500/80 hover:bg-blue-500 rounded-full flex items-center justify-center transition-all backdrop-blur-sm">
                            <Play className="h-12 w-12 text-white fill-current ml-2" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => navigateImage("prev")}
                      className="flex items-center text-white hover:text-blue-400 transition-colors"
                    >
                      <ChevronLeft className="h-6 w-6 mr-2" /> Previous
                    </button>

                    <button
                      onClick={() => navigateImage("next")}
                      className="flex items-center text-white hover:text-blue-400 transition-colors"
                    >
                      Next <ChevronRight className="h-6 w-6 ml-2" />
                    </button>
                  </div>
                </div>

                <div className="lg:w-1/3 text-white">
                  <h3 className="text-2xl font-bold mb-3">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {selectedImage.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm uppercase tracking-wider text-gray-400 mb-2">
                      Category
                    </h4>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm capitalize">
                      {selectedImage.category}
                    </span>
                  </div>

                  <button className="flex items-center text-blue-400 hover:text-blue-300 transition-colors">
                    <ExternalLink className="h-5 w-5 mr-2" /> View Case Study
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes pulse-slower {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default GallerySection;
