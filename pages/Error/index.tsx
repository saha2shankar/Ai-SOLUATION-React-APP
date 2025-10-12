// src/pages/NotFound.tsx
import React from "react";
import { Button } from "../../components/ui/button";
import { NavigationService, ROUTES } from "../../routes";

const NotFound: React.FC = () => {
  const ContactClick = () => {
    NavigationService.navigate(ROUTES.CONTACT);
  };

  const HomeClick = () => {
    NavigationService.navigate(ROUTES.HOME);
  };
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100 p-6 text-center">
      {/* 404 Illustration */}
      <div className="mb-6">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/025/793/044/original/monitoring-trends-bw-error-404-animation-buying-stocks-error-message-gif-motion-graphic-price-prediction-on-business-platform-animated-character-outline-4k-isolated-on-white-background-video.jpg"
          alt="404 Error"
          className="h-64 mx-auto mb-4"
          loading="lazy"
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-[48px] font-extrabold fill-gray-900"
        >
          404
        </text>
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-2">Page Not Found</h1>

      {/* Message */}
      <p className="text-gray-400 mb-8 max-w-md">
        Sorry, we couldn’t find the page you were looking for. It might have
        been removed, renamed, or doesn’t exist anymore.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center">
        <Button
          onClick={HomeClick}
          className="bg-white text-gray-900 font-semibold px-5 py-2.5 rounded-md shadow-md hover:bg-gray-200 transition"
        >
          Go Home
        </Button>
        <Button onClick={ContactClick}>Contact Support</Button>
      </div>

      {/* Hint */}
      <p className="mt-10 text-sm text-gray-500">
        Tip: Check the URL or use the site navigation above.
      </p>
    </main>
  );
};

export default NotFound;
