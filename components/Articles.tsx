import React, { useState } from "react";
import { Calendar, MapPin, Users, ArrowRight, Clock, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Articles() {
  const articles = [
    {
      title: "The Future of Cloud Computing in Enterprise",
      description:
        "Exploring how cloud technologies are reshaping business operations and driving digital transformation.",
      image:
        "https://images.unsplash.com/photo-1681164315430-6159b2361615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwYXJ0aWNsZXxlbnwxfHx8fDE3NTUyNTEzMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Dr. Ahmed Al-Hassan",
      date: "December 15, 2024",
      readTime: "8 min read",
      views: "2.1k",
      category: "Cloud Technology",
    },
    {
      title: "Building Scalable Web Applications with Microservices",
      description:
        "A comprehensive guide to implementing microservices architecture for modern web applications.",
      image:
        "https://t4.ftcdn.net/jpg/03/14/92/75/360_F_314927575_yqFMAuXFTNC6gBflR2njRZ4bQb8dAb7y.jpg",
      author: "Sarah Al-Mansouri",
      date: "December 10, 2024",
      readTime: "12 min read",
      views: "3.5k",
      category: "Web Development",
    },
    {
      title: "AI-Powered Analytics: Transforming Business Intelligence",
      description:
        "How artificial intelligence is revolutionizing data analytics and business decision-making processes.",
      image:
        "https://plus.unsplash.com/premium_photo-1680700221525-c41dc28197f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGlnaXRhbCUyMHRlY2h8ZW58MHx8MHx8fDA%3D",
      author: "Mohammed Al-Rashid",
      date: "December 5, 2024",
      readTime: "10 min read",
      views: "1.8k",
      category: "Artificial Intelligence",
    },
  ];
  const events = {
    upcoming: [
      {
        title: "AI Innovation Summit 2025",
        description:
          "Our flagship annual summit in Sunderland brings together businesses and researchers to explore how AI assistants and affordable prototyping are shaping the future of work.",
        date: "June 5-7, 2025",
        location: "Sunderland, United Kingdom",
        attendees: "500+ expected",
        image:
          "https://images.unsplash.com/photo-1582192904915-d89c7250b235?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        type: "Conference",
      },
      {
        title: "AI for Emerging Industries Workshop",
        description:
          "A regional workshop in Kathmandu exploring AI adoption in healthcare, IT, and retail, with practical demos of employee-support assistants.",
        date: "April 20, 2025",
        location: "Kathmandu, Nepal",
        attendees: "120 participants",
        image:
          "https://images.unsplash.com/photo-1609323169878-b57e5a78bb03?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        type: "Workshop",
      },
    ],
    past: [
      {
        title: "Digital Workforce Forum 2024",
        description:
          "Held in Sunderland, this forum focused on digital employee experience, highlighting how AI reduced prototyping time by 65% in local businesses.",
        date: "October 15, 2024",
        location: "Sunderland, United Kingdom",
        attendees: "300+ attended",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        type: "Forum",
        gallery: [
          "AI assistant live demos",
          "Panel on digital employee experience",
          "Networking with Sunderland businesses",
        ],
      },
      {
        title: "AI Adoption Masterclass",
        description:
          "An online + in-person hybrid session hosted in Nepal showcasing practical AI tools for small businesses.",
        date: "August 28, 2024",
        location: "Kathmandu, Nepal & Online",
        attendees: "200+ attended",
        image:
          "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        type: "Masterclass",
        gallery: [
          "Case study presentations",
          "Hands-on AI training",
          "Q&A sessions",
        ],
      },
    ],
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-blue-50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-blue-50 to-transparent"></div>
        <div className="pattern-dots pattern-blue-500 pattern-opacity-20 pattern-size-4 absolute inset-0"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
            Insights & Activities
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Articles & Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay updated with our latest insights, industry trends, and upcoming
            events. Join our community of technology professionals and thought
            leaders.
          </p>
        </div>

        <Tabs defaultValue="articles" className="w-full">
          <TabsList className="flex w-full max-w-md mx-auto mb-12 bg-gray-100 p-1 rounded-xl">
            <TabsTrigger
              value="articles"
              className="flex-1 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 rounded-lg py-3 font-medium transition-all"
            >
              Latest Articles
            </TabsTrigger>
            <TabsTrigger
              value="upcoming"
              className="flex-1 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 rounded-lg py-3 font-medium transition-all"
            >
              Upcoming Events
            </TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden flex flex-col h-full"
                >
                  <div className="overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <Badge
                        variant="secondary"
                        className="bg-white/90 backdrop-blur-sm text-gray-800 hover:bg-white"
                      >
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="line-clamp-2 group-hover:text-blue-600 transition-colors text-xl mb-2">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3 text-gray-600">
                      {article.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 mt-auto">
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span className="font-medium">By {article.author}</span>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{article.date}</span>
                        <span className="mx-2">•</span>
                        <Eye className="h-4 w-4 mr-1" />
                        {article.views}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        Read More{" "}
                        <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 border-gray-300"
              >
                View All Articles
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="upcoming" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {events.upcoming.map((event, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
                >
                  <div className="overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    <ImageWithFallback
                      src={event.image}
                      alt={event.title}
                      className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <Badge className="bg-white/90 backdrop-blur-sm text-gray-800 hover:bg-white">
                        {event.type}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 z-20">
                      <Badge
                        variant="outline"
                        className="bg-green-50/90 backdrop-blur-sm text-green-700 border-green-200"
                      >
                        Upcoming
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="group-hover:text-blue-600 transition-colors text-xl mb-2">
                      {event.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-5">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2 text-blue-500" />
                        {event.attendees}
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-medium">
                      Register Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 mt-12 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Stay Updated
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-5">
                Subscribe to our newsletter to get notified about upcoming
                events and new articles
              </p>
              <div className="flex max-w-md mx-auto gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
                  Subscribe
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <style>{`
        .pattern-dots {
          background-image: radial-gradient(currentColor 1px, transparent 1px);
          background-size: 16px 16px;
        }
      `}</style>
    </section>
  );
}
