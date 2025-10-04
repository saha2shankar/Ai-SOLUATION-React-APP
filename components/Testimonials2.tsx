import { useState, useEffect } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
} from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  video?: string;
  audio?: string;
  highlights: string[];
}

export function ModernTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Chief Technology Officer",
      company: "RetailMax Corporation",
      content:
        "Working with AI-Solutions was a game-changer for our retail platform. Their AI assistant reduced prototyping time by 65% and helped us deliver products to market much faster.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      video: "https://player.vimeo.com/video/516189536",
      highlights: [
        "65% faster prototyping",
        "40% sales increase",
        "99.9% uptime",
      ],
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      position: "Medical Director",
      company: "MediCare Plus",
      content:
        "The healthcare system powered by AI-Solutions has streamlined our daily operations. Appointments are faster, records are more secure, and our staff adapted easily.",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      audio: "/audio/medical-testimonial.mp3",
      highlights: [
        "50% faster appointments",
        "30% less admin work",
        "100% HIPAA compliant",
      ],
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      position: "Operations Manager",
      company: "HealthFirst Hospitals",
      content:
        "Implementation was seamless and the impact was immediate. Predictive analytics gave us clarity we never had before, improving productivity across departments.",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      highlights: [
        "45% process improvement",
        "3x faster reporting",
        "Seamless integration",
      ],
    },
    {
      id: 4,
      name: "Daniel Roberts",
      position: "CTO",
      company: "InnovateX Labs",
      content:
        "AI-Solutions’ rapid prototyping tools cut our development cycle in half. We were able to test, iterate, and launch features with incredible speed.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&q=80",
      highlights: [
        "50% faster product launch",
        "35% lower development cost",
        "2x innovation speed",
      ],
    },
    {
      id: 5,
      name: "Robert Williams",
      position: "Portfolio Manager",
      company: "InvestPro Financial",
      content:
        "The predictive analytics dashboard from AI-Solutions completely transformed how we make decisions. Real-time insights gave us a real competitive edge.",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80",
      highlights: [
        "3x faster investment decisions",
        "25% higher ROI",
        "90% time saved",
      ],
    },
  ];

  // Auto-rotate
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const next = () =>
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  const prev = () =>
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 md:h-5 md:w-5 ${
          i < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }`}
      />
    ));

  return (
    <div className=" flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative py-12 md:py-0">
      <div className="text-center mt-10 mb-10">
        <section>
          <div className="text-center">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
              Testimonials
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from industry leaders on how our AI solutions transformed
              their businesses.
            </p>
          </div>
        </section>
      </div>
      <div className="relative w-full max-w-7xl px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center m-10 justify-center md:space-x-6 space-y-6 md:space-y-0">
          {testimonials.map((t, i) => {
            const isActive = i === activeIndex;
            const isPrev =
              i ===
              (activeIndex - 1 + testimonials.length) % testimonials.length;
            const isNext = i === (activeIndex + 1) % testimonials.length;

            return (
              <div
                key={t.id}
                className={`transition-all duration-700 ease-in-out transform ${
                  isActive
                    ? "scale-100 opacity-100 z-20 w-full md:w-[70%]"
                    : isPrev || isNext
                    ? "scale-90 opacity-60 z-10 hidden md:block w-[25%]"
                    : "scale-75 opacity-0 hidden"
                }`}
              >
                <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl md:shadow-2xl p-6 md:p-8 relative border border-white/30">
                  {/* Profile */}
                  <div className="flex items-center mb-4 md:mb-6">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-12 w-12 md:h-16 md:w-16 rounded-full object-cover ring-2 ring-indigo-100 mr-3 md:mr-4"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                        {t.name}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-600">
                        {t.position}
                      </p>
                      <p className="text-xs text-indigo-600">{t.company}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 text-base md:text-lg mb-4 md:mb-6 leading-relaxed">
                    “{t.content}”
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1 md:gap-2 mb-4 md:mb-6">
                    {t.highlights.map((h, j) => (
                      <span
                        key={j}
                        className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full flex items-center"
                      >
                        <Sparkles className="h-3 w-3 mr-1" /> {h}
                      </span>
                    ))}
                  </div>

                  {/* Stars */}
                  <div className="flex">{renderStars(t.rating)}</div>

                  {/* Media */}
                  {(t.video || t.audio) && (
                    <div className="absolute bottom-3 md:bottom-4 right-3 md:right-4 flex space-x-2">
                      {t.video && (
                        <a
                          href={t.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-indigo-100 rounded-full text-indigo-600 hover:bg-indigo-200 transition"
                          aria-label="Watch video testimonial"
                        >
                          <Play className="h-3 w-3 md:h-4 md:w-4" />
                        </a>
                      )}
                      {t.audio && (
                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          className="p-2 bg-indigo-100 rounded-full text-indigo-600 hover:bg-indigo-200 transition"
                          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                        >
                          {isMuted ? (
                            <VolumeX className="h-3 w-3 md:h-4 md:w-4" />
                          ) : (
                            <Volume2 className="h-3 w-3 md:h-4 md:w-4" />
                          )}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <button
          onClick={prev}
          className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 bg-white shadow-lg p-2 md:p-3 rounded-full hover:scale-110 transition"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-gray-700" />
        </button>
        <button
          onClick={next}
          className="absolute right-0 md:right-2 top-1/2 -translate-y-1/2 bg-white shadow-lg p-2 md:p-3 rounded-full hover:scale-110 transition"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-gray-700" />
        </button>

        {/* Play/Pause */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="absolute -bottom-8 md:bottom-6 left-1/2 -translate-x-1/2 bg-white p-2 md:p-3 rounded-full shadow-md hover:scale-110 transition"
          aria-label={isAutoPlaying ? "Pause rotation" : "Play rotation"}
        >
          {isAutoPlaying ? (
            <Pause className="h-4 w-4 md:h-5 md:w-5 text-gray-700" />
          ) : (
            <Play className="h-4 w-4 md:h-5 md:w-5 text-gray-700" />
          )}
        </button>

        {/* Indicators for mobile */}
        <div className="flex justify-center mt-8 md:hidden space-x-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2 w-2 rounded-full ${
                i === activeIndex ? "bg-indigo-600" : "bg-gray-300"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ModernTestimonials;
