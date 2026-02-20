import React from "react";
import {
  ClipboardList,
  CreditCard,
  BookOpen,
  CheckCircle,
  MessageCircle,
  Calendar,
  Users,
} from "lucide-react";
import Container from "../Common/Container";

export default function KingdomDetailsControl() {
  const features = [
    {
      icon: ClipboardList,
      title: "View progress reports and attendance",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: CreditCard,
      title: "Manage payments via Stripe (AU) or ESA (US)",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: BookOpen,
      title: "Access course modules and assignments",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: CheckCircle,
      title: "Consent management system built-in seamlessly.",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: MessageCircle,
      title: "Message teachers directly anytime needed.",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
    },
    {
      icon: Calendar,
      title: "Track class schedules and term dates",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
    },
    {
      icon: Users,
      title: "Request additional 1:1 sessions with their teacher",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <div className="bg-white py-14">
      <Container>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-gray-900 mb-4">
            Full Visibility and Control For Parents
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Parents can easily manage enrolments, monitor progress, and stay
            connected with their child's teachers — all through the KTA+
            dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="w-full bg-white border flex gap-3 items-start border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div>
                  <div
                    className={`${feature.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                </div>
                <p className="text-gray-800 text-base leading-relaxed">
                  {feature.title}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
