import React from 'react';
import { Heart, TrendingUp, Bot, BarChart3 } from 'lucide-react';

const Solution = () => {
  const features = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Emotional Tracking",
      description: "Daily mood and stress level monitoring with smart algorithms that detect patterns and early warning signs.",
      color: "bg-red-100 text-red-600"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Academic Recovery",
      description: "AI-powered recommendations to help students bounce back from academic setbacks and maintain momentum.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "AI Mentor", 
      description: "24/7 virtual support system providing personalized guidance and coping strategies for students.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Insights Dashboard",
      description: "Comprehensive analytics for institutes to track student wellbeing trends and intervention effectiveness.",
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <section id="solution" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            A Comprehensive Solution for
            <span className="text-blue-600"> Student Wellbeing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            InsideMentor combines AI-powered tracking, personalized support, and actionable insights 
            to create a holistic approach to student mental health management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Mockup Placeholder */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl h-64 md:h-80 flex items-center justify-center">
            <div className="text-white text-center">
              <BarChart3 className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Solution Dashboard Mockup</h3>
              <p className="text-blue-100">Interactive analytics and student monitoring interface</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;