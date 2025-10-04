import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Minimize2,
  Maximize2,
  Bot,
  User,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { sendContactRequest } from "../services/contactService";

// Types for messages and form data
type MessageType = {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
  quickReplies?: string[];
};

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  jobTitle: string;
  jobDetails: string;
};

// Initial form data
const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  jobTitle: "",
  jobDetails: "",
};

// FAQ data with more questions
const faqs = [
  {
    id: 1,
    question: "What services does AI-Solutions offer?",
    answer:
      "AI-Solutions offers AI-powered software solutions to enhance digital employee experience, including custom AI development, AI-powered prototyping, and implementation services. We also provide AI strategy consulting, data analytics, and machine learning solutions tailored to your business needs.",
    keywords: ["services", "offerings", "what do you do", "capabilities"],
  },
  {
    id: 2,
    question: "How does your pricing work?",
    answer:
      "Our pricing is customized based on project requirements. We offer flexible pricing models including project-based, subscription, and outcome-based pricing. Contact us for a personalized quote. We also offer scalable solutions for businesses of all sizes.",
    keywords: ["pricing", "cost", "price", "how much", "payment"],
  },
  {
    id: 3,
    question: "Can you help with AI implementation in our existing systems?",
    answer:
      "Yes, we specialize in integrating AI solutions with existing systems. Our team can assess your current infrastructure and develop a seamless integration plan. We ensure minimal disruption to your operations while maximizing the value of AI technologies.",
    keywords: [
      "implementation",
      "integration",
      "existing systems",
      "current infrastructure",
    ],
  },
  {
    id: 4,
    question: "How long does it take to develop a custom AI solution?",
    answer:
      "Development timelines vary based on project complexity. Simple implementations may take 4-6 weeks, while more complex solutions can take 3-6 months. We'll provide a detailed timeline during consultation. We follow agile methodologies to deliver value incrementally.",
    keywords: [
      "timeline",
      "how long",
      "duration",
      "timeframe",
      "development time",
    ],
  },
  {
    id: 5,
    question: "Do you offer support after implementation?",
    answer:
      "Yes, we provide comprehensive post-implementation support including maintenance, updates, and training. We offer various support packages to meet your needs. Our team is available 24/7 for critical issues and we provide regular system health checks.",
    keywords: [
      "support",
      "maintenance",
      "updates",
      "after implementation",
      "training",
    ],
  },
  {
    id: 6,
    question: "What industries do you serve?",
    answer:
      "We serve a wide range of industries including healthcare, finance, retail, manufacturing, and technology. Our solutions are adaptable to various sectors and we have experience delivering value across diverse business domains.",
    keywords: [
      "industries",
      "sectors",
      "clients",
      "healthcare",
      "finance",
      "retail",
    ],
  },
  {
    id: 7,
    question: "Do you provide AI training for our team?",
    answer:
      "Absolutely! We offer comprehensive training programs tailored to your team's needs. From basic AI literacy to advanced technical training, we ensure your staff can effectively use and maintain the solutions we implement.",
    keywords: ["training", "education", "workshops", "team training"],
  },
  {
    id: 8,
    question: "How do you ensure data security?",
    answer:
      "Data security is our top priority. We implement industry-standard encryption, access controls, and compliance measures. We're GDPR compliant and follow best practices for data protection. Regular security audits are part of our maintenance packages.",
    keywords: ["security", "data protection", "privacy", "gdpr", "encryption"],
  },
  {
    id: 9,
    question: "What makes your AI solutions different?",
    answer:
      "Our solutions are uniquely focused on enhancing employee experience, which leads to better adoption and ROI. We combine cutting-edge technology with human-centered design principles to create solutions that are both powerful and intuitive to use.",
    keywords: ["difference", "unique", "why choose", "advantages", "benefits"],
  },
  {
    id: 10,
    question: "Can I see case studies or examples of your work?",
    answer:
      "Certainly! We have several case studies showcasing successful implementations across various industries. Please contact our sales team for specific examples relevant to your industry. We can also arrange demos of similar solutions we've developed.",
    keywords: ["case studies", "examples", "portfolio", "showcase", "demos"],
  },
];

// Predefined responses with alternatives
const botResponses = {
  greeting: [
    "Hello! 👋 Welcome to AI-Solutions. We deliver AI-based software solutions to enhance the digital employee experience. How can I assist you today?",
    "Hi there! 😊 Thanks for reaching out to AI-Solutions. We specialize in AI-powered tools that improve workplace productivity. What can I help you with?",
    "Welcome to AI-Solutions! 🚀 We're excited to help you transform your employee experience with AI. How may I assist you today?",
  ],
  services: [
    "AI-Solutions offers a range of services including:\n• Custom AI software development\n• AI-powered prototyping\n• Implementation and integration services\n• AI strategy consulting\n• Training and support\n\nWhat specific service are you interested in?",
    "Our comprehensive services include:\n• Tailored AI solutions development\n• Rapid prototyping with AI capabilities\n• Seamless system integration\n• Strategic AI consulting\n• Ongoing training and support\n\nWhich area would you like to explore further?",
    "We provide end-to-end AI solutions:\n• Custom AI application development\n• AI-enhanced prototyping\n• Integration with existing systems\n• AI strategy and roadmap planning\n• Complete training programs\n\nWhat specifically interests you?",
  ],
  about: [
    "AI-Solutions is a startup focused on delivering AI-based software solutions that enhance the digital employee experience. Our mission is to make AI accessible and practical for businesses of all sizes.",
    "We're AI-Solutions, a innovative company dedicated to creating AI tools that improve how employees work. Our goal is to make advanced AI technology usable and beneficial for everyday business operations.",
    "At AI-Solutions, we develop artificial intelligence applications that transform workplace experiences. We believe in practical AI that delivers real value to organizations and their teams.",
  ],
  contact: [
    "I'd be happy to help you get in touch with our team. Could you please provide some information so we can best assist you?",
    "Great! Let's connect you with the right person on our team. Please share a few details so we can provide the most relevant assistance.",
    "I can arrange for you to speak with one of our experts. Just need some basic information to direct your inquiry appropriately.",
  ],
  thanks: [
    "Thank you for your interest in AI-Solutions! Our team will review your information and get back to you within 24 hours. Is there anything else I can help you with?",
    "Thanks for reaching out! We've received your information and will contact you shortly. In the meantime, is there anything else you'd like to know?",
    "Appreciate you contacting AI-Solutions! Our team will be in touch soon. Can I help with anything else while you wait?",
  ],
  fallback: [
    "I'm not sure I understand. Could you please rephrase your question or select from these options: learn about our services, company information, or contact us?",
    "I didn't quite get that. Would you mind rephrasing? Alternatively, you can ask about our services, company, or contact options.",
    "I'm still learning! Could you try asking in a different way? You might also explore our services, learn about us, or request to contact our team.",
  ],
};

// Random response selector
const getRandomResponse = (responseType: keyof typeof botResponses): string => {
  const responses = botResponses[responseType];
  return responses[Math.floor(Math.random() * responses.length)];
};

export default function Chatbot() {
  // State management
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [inquiries, setInquiries] = useState<ContactFormData[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize chat with greeting message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(getRandomResponse("greeting"), [
        "Our Services",
        "About AI-Solutions",
        "Contact Us",
        "Pricing Info",
      ]);
    }
  }, [isOpen]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, isMinimized, showContactForm]);

  // Add a bot message with typing simulation
  const addBotMessage = (text: string, quickReplies?: string[]) => {
    setIsTyping(true);

    setTimeout(() => {
      const newMessage: MessageType = {
        id: Date.now().toString(),
        text,
        sender: "bot",
        timestamp: new Date(),
        quickReplies,
      };
      setMessages((prev) => [...prev, newMessage]);
      setIsTyping(false);
    }, 1000);
  };

  // Add a user message
  const addUserMessage = (text: string) => {
    const newMessage: MessageType = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  // Handle quick reply selection
  const handleQuickReply = (text: string) => {
    addUserMessage(text);
    setInputMessage("");

    // Process after a short delay
    setTimeout(() => {
      processUserInput(text);
    }, 500);
  };

  // Process user input
  const processUserInput = (text: string) => {
    const lowerText = text.toLowerCase();

    // Check for keywords and respond accordingly
    if (
      lowerText.includes("service") ||
      lowerText.includes("offer") ||
      lowerText.includes("what do you do") ||
      lowerText.match(/what.*(do|can).*you/) ||
      lowerText.includes("capability") ||
      lowerText.includes("provide")
    ) {
      addBotMessage(getRandomResponse("services"), [
        "Custom AI Development",
        "AI Integration",
        "Consulting Services",
        "Back to Main Menu",
      ]);
    } else if (
      lowerText.includes("about") ||
      lowerText.includes("company") ||
      lowerText.includes("who are you") ||
      lowerText.includes("what is ai-solutions") ||
      lowerText.includes("tell me about")
    ) {
      addBotMessage(getRandomResponse("about"), [
        "Our Services",
        "Contact Sales",
        "Case Studies",
      ]);
    } else if (
      lowerText.includes("contact") ||
      lowerText.includes("talk") ||
      lowerText.includes("speak") ||
      lowerText.includes("human") ||
      lowerText.includes("sales") ||
      lowerText.includes("representative") ||
      lowerText.includes("call me") ||
      lowerText.includes("phone")
    ) {
      addBotMessage(getRandomResponse("contact"));
      setTimeout(() => setShowContactForm(true), 800);
    } else if (
      lowerText.includes("price") ||
      lowerText.includes("cost") ||
      lowerText.includes("pricing") ||
      lowerText.includes("how much") ||
      lowerText.includes("payment") ||
      lowerText.includes("fee")
    ) {
      const pricingFaq = faqs.find((faq) => faq.id === 2);
      addBotMessage(pricingFaq?.answer || getRandomResponse("fallback"), [
        "Get a Quote",
        "See Services",
        "Contact Sales",
      ]);
    } else if (
      lowerText.includes("faq") ||
      lowerText.includes("question") ||
      lowerText.includes("help") ||
      lowerText.includes("common question")
    ) {
      addBotMessage(
        "Here are some frequently asked questions:\n" +
          faqs.map((faq, index) => `${index + 1}. ${faq.question}`).join("\n") +
          "\n\nWhich question would you like me to answer? (Enter the number)"
      );
    } else if (/^[1-9]$|^10$/.test(lowerText.trim())) {
      // User entered a number to select an FAQ
      const faqIndex = parseInt(lowerText.trim()) - 1;
      if (faqIndex >= 0 && faqIndex < faqs.length) {
        addBotMessage(
          `**${faqs[faqIndex].question}**\n\n${faqs[faqIndex].answer}`,
          ["More FAQs", "Contact Us", "Main Menu"]
        );
      } else {
        addBotMessage("Please select a valid question number (1-10).");
      }
    } else if (
      lowerText.includes("thank") ||
      lowerText.includes("thanks") ||
      lowerText.includes("appreciate")
    ) {
      addBotMessage(
        "You're welcome! Is there anything else I can help you with?",
        ["Our Services", "Contact Options", "Pricing"]
      );
    } else if (
      lowerText.includes("hello") ||
      lowerText.includes("hi") ||
      lowerText.includes("hey")
    ) {
      addBotMessage(getRandomResponse("greeting"), [
        "Services",
        "Pricing",
        "Contact",
      ]);
    } else if (
      lowerText.includes("bye") ||
      lowerText.includes("goodbye") ||
      lowerText.includes("see you")
    ) {
      addBotMessage(
        "Thanks for chatting with us! Feel free to come back anytime if you have more questions. Have a great day! 👋"
      );
    } else if (lowerText.includes("admin") || lowerText.includes("login")) {
      // Simple admin access for demo (in real app, this would have proper auth)
      if (lowerText.includes("demo123")) {
        addBotMessage(
          "Admin access granted. You can now view customer inquiries."
        );
        setIsAdmin(true);
      } else {
        addBotMessage(
          "To access admin features, please enter the admin password."
        );
      }
    } else {
      // Check if the message matches any FAQ by keyword
      let matchedFaq = null;

      for (const faq of faqs) {
        // Check if any keyword is in the user's message
        if (
          faq.keywords.some((keyword) =>
            lowerText.includes(keyword.toLowerCase())
          )
        ) {
          matchedFaq = faq;
          break;
        }
      }

      if (matchedFaq) {
        addBotMessage(`**${matchedFaq.question}**\n\n${matchedFaq.answer}`, [
          "More FAQs",
          "Contact Us",
        ]);
      } else {
        addBotMessage(getRandomResponse("fallback"), [
          "Services",
          "About Us",
          "Contact",
          "Pricing",
        ]);
      }
    }
  };

  // Handle sending a message
  const handleSendMessage = () => {
    if (inputMessage.trim() === "") return;

    addUserMessage(inputMessage);
    setInputMessage("");

    // Process after a short delay to simulate thinking
    setTimeout(() => {
      processUserInput(inputMessage);
    }, 500);
  };

  // Handle form input changes
  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user types
    if (formErrors[name as keyof ContactFormData]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const errors: Partial<ContactFormData> = {};
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
      isValid = false;
    }

    if (!formData.company.trim()) {
      errors.company = "Company name is required";
      isValid = false;
    }

    if (!formData.country.trim()) {
      errors.country = "Country is required";
      isValid = false;
    }

    if (!formData.jobTitle.trim()) {
      errors.jobTitle = "Job title is required";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  // Handle form submission
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      try {
        // Prepare data for API
        const contactData = {
          email: formData.email,
          mobileNumber: formData.phone,
          country: formData.country,
          jobTitle: formData.jobTitle,
          projectDescription: formData.jobDetails,
          fullName: formData.name,
        };

        // Send request using our service
        const response = await sendContactRequest(contactData);

        if (response.status === "success") {
          // Add to inquiries for admin view
          setInquiries((prev) => [...prev, formData]);
          setFormData(initialFormData);
          setShowContactForm(false);

          // Thank the user
          addBotMessage(response.message || getRandomResponse("thanks"), [
            "More Services",
            "Schedule a Call",
            "Browse FAQs",
          ]);

          toast.success(
            response.message || "Your inquiry has been sent successfully!"
          );
        } else {
          // Show error message
          addBotMessage(
            `Sorry, there was a problem: ${response.message}. Please try again.`
          );
          toast.error(
            response.message || "Failed to send your inquiry. Please try again."
          );
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        addBotMessage(
          "Sorry, there was an unexpected error. Please try again later."
        );
        toast.error("An unexpected error occurred. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Toggle chat window
  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    if (isMinimized) setIsMinimized(false);
  };

  // Toggle minimize/maximize
  const toggleMinimize = () => {
    setIsMinimized((prev) => !prev);
  };

  return (
    <>
      {/* Chat button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className="rounded-full w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:shadow-xl flex items-center justify-center"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>

      {/* Chat window */}
      {isOpen && (
        <div
          style={{
            height: isMinimized ? "60px" : "550px",
            width: isMinimized ? "300px" : "380px",
            transition: "height 0.3s, width 0.3s",
          }}
          className="fixed bottom-24 right-6 bg-white rounded-xl shadow-2xl overflow-hidden z-50 flex flex-col border border-gray-200"
        >
          {/* Chat header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-blue-700 rounded-full flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div>
                <span className="font-semibold">AI-Solutions Assistant</span>
                <p className="text-xs text-blue-100">Online • Ready to help</p>
              </div>
            </div>
            <div className="flex space-x-1">
              <button
                className="h-8 w-8 text-white hover:bg-white/10 rounded-full flex items-center justify-center"
                onClick={toggleMinimize}
              >
                {isMinimized ? (
                  <Maximize2 size={16} />
                ) : (
                  <Minimize2 size={16} />
                )}
              </button>
              <button
                className="h-8 w-8 text-white hover:bg-white/10 rounded-full flex items-center justify-center"
                onClick={toggleChat}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Chat content - conditionally rendered based on minimized state */}
          {!isMinimized && (
            <>
              {/* Admin view */}
              {isAdmin ? (
                <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                  <h3 className="font-bold text-lg mb-4 text-gray-800">
                    Customer Inquiries
                  </h3>
                  {inquiries.length === 0 ? (
                    <div className="text-center py-8">
                      <Mail size={40} className="mx-auto text-gray-300 mb-3" />
                      <p className="text-gray-500">No inquiries yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inquiry, index) => (
                        <div
                          key={index}
                          className="p-4 border border-gray-200 shadow-sm rounded-lg bg-white"
                        >
                          <h4 className="font-bold text-gray-800">
                            {inquiry.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {inquiry.email} | {inquiry.phone}
                          </p>
                          <p className="text-sm">
                            {inquiry.company} - {inquiry.country}
                          </p>
                          <p className="text-sm font-medium mt-2">
                            {inquiry.jobTitle}
                          </p>
                          <p className="text-sm mt-1 text-gray-700">
                            {inquiry.jobDetails}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-6">
                    <button
                      className="w-full py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                      onClick={() => {
                        setIsAdmin(false);
                        addBotMessage(
                          "Returning to customer chat mode. How can I help you?",
                          ["Services", "Pricing", "Contact"]
                        );
                      }}
                    >
                      Return to Chat
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Messages area */}
                  <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`mb-4 flex ${
                          message.sender === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl p-4 ${
                            message.sender === "user"
                              ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-none"
                              : "bg-gray-100 text-gray-800 rounded-bl-none"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            {message.sender === "bot" ? (
                              <Bot size={14} className="text-blue-600" />
                            ) : (
                              <User size={14} className="text-blue-400" />
                            )}
                            <span className="text-xs font-medium">
                              {message.sender === "bot"
                                ? "AI Assistant"
                                : "You"}
                            </span>
                          </div>
                          <p className="whitespace-pre-line">{message.text}</p>
                          <p className="text-xs mt-2 opacity-70">
                            {message.timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Quick replies */}
                    {messages.length > 0 &&
                      messages[messages.length - 1].quickReplies && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {messages[messages.length - 1].quickReplies?.map(
                            (reply, index) => (
                              <button
                                key={index}
                                className="py-1.5 px-3 text-xs rounded-full bg-white hover:bg-blue-50 border border-blue-200 text-blue-700"
                                onClick={() => handleQuickReply(reply)}
                              >
                                {reply}
                              </button>
                            )
                          )}
                        </div>
                      )}

                    {/* Typing indicator */}
                    {isTyping && (
                      <div className="flex mb-4">
                        <div className="bg-gray-100 text-gray-800 rounded-2xl rounded-bl-none p-4">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.4s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Contact form */}
                  {showContactForm ? (
                    <div className="p-4 border-t border-gray-200 bg-white overflow-y-auto">
                      <h3 className="font-medium mb-3 text-gray-800">
                        Contact Information
                      </h3>
                      <form onSubmit={handleSubmitForm} className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="col-span-2 sm:col-span-1">
                            <label className="text-sm">Name*</label>
                            <input
                              name="name"
                              value={formData.name}
                              onChange={handleFormChange}
                              className={`w-full p-2 border rounded-md ${
                                formErrors.name
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {formErrors.name && (
                              <p className="text-red-500 text-xs mt-1">
                                {formErrors.name}
                              </p>
                            )}
                          </div>

                          <div className="col-span-2 sm:col-span-1">
                            <label className="text-sm">Email*</label>
                            <input
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleFormChange}
                              className={`w-full p-2 border rounded-md ${
                                formErrors.email
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {formErrors.email && (
                              <p className="text-red-500 text-xs mt-1">
                                {formErrors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm">Phone Number*</label>
                          <input
                            name="phone"
                            value={formData.phone}
                            onChange={handleFormChange}
                            className={`w-full p-2 border rounded-md ${
                              formErrors.phone
                                ? "border-red-500"
                                : "border-gray-300"
                            }`}
                          />
                          {formErrors.phone && (
                            <p className="text-red-500 text-xs mt-1">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-sm">Company*</label>
                            <input
                              name="company"
                              value={formData.company}
                              onChange={handleFormChange}
                              className={`w-full p-2 border rounded-md ${
                                formErrors.company
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {formErrors.company && (
                              <p className="text-red-500 text-xs mt-1">
                                {formErrors.company}
                              </p>
                            )}
                          </div>

                          <div>
                            <label className="text-sm">Country*</label>
                            <input
                              name="country"
                              value={formData.country}
                              onChange={handleFormChange}
                              className={`w-full p-2 border rounded-md ${
                                formErrors.country
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {formErrors.country && (
                              <p className="text-red-500 text-xs mt-1">
                                {formErrors.country}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm">Job Title*</label>
                          <input
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleFormChange}
                            className={`w-full p-2 border rounded-md ${
                              formErrors.jobTitle
                                ? "border-red-500"
                                : "border-gray-300"
                            }`}
                          />
                          {formErrors.jobTitle && (
                            <p className="text-red-500 text-xs mt-1">
                              {formErrors.jobTitle}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="text-sm">How can we help?*</label>
                          <textarea
                            name="jobDetails"
                            value={formData.jobDetails}
                            onChange={handleFormChange}
                            rows={3}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            placeholder="Tell us about your project or requirements..."
                          />
                        </div>

                        <div className="flex justify-between pt-2">
                          <button
                            type="button"
                            className="py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                            onClick={() => setShowContactForm(false)}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:from-blue-700 hover:to-purple-700 disabled:opacity-50"
                          >
                            {isSubmitting ? "Sending..." : "Submit"}
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    /* Input area */
                    <div className="p-3 border-t border-gray-200 bg-white">
                      <div className="flex space-x-2">
                        <input
                          ref={inputRef}
                          value={inputMessage}
                          onChange={(e) => setInputMessage(e.target.value)}
                          placeholder="Type your message..."
                          onKeyPress={(e) => {
                            if (e.key === "Enter") handleSendMessage();
                          }}
                          className="w-full p-2 border border-gray-300 rounded-full"
                        />
                        <button
                          onClick={handleSendMessage}
                          className="rounded-full w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center justify-center"
                        >
                          <Send size={18} className="text-white" />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}
