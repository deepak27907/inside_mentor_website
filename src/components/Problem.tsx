import React from 'react';
import { AlertTriangle, Heart, TrendingDown, Users } from 'lucide-react';

const Problem = () => {
  const problems = [
    {
      icon: <AlertTriangle className="h-6 w-6" />,
      text: "65% of coaching institute students experience high stress and anxiety levels"
    },
    {
      icon: <TrendingDown className="h-6 w-6" />,
      text: "Academic performance drops significantly when mental health issues go undetected"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      text: "Institutes struggle to identify students who need emotional support early"
    },
    {
      icon: <Users className="h-6 w-6" />,
      text: "Lack of systematic approach to monitor student wellbeing at scale"
    }
  ];

  return (
    <section id="problem" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              You Can't Fix a Problem 
              <span className="text-red-500"> You Can't See.</span>
            </h2>
            
            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    {problem.icon}
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">{problem.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-red-50 rounded-xl border-l-4 border-red-500">
              <p className="text-lg text-red-800 font-medium">
                Traditional methods of student assessment focus only on academic performance, 
                missing critical mental health indicators that could prevent dropouts and improve outcomes.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-16 w-16 text-red-500" />
                </div>
                <p className="text-xl font-semibold text-gray-800">Student struggling silently</p>
                <p className="text-gray-600 mt-2">Empathetic representation of student stress</p>
              </div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4 border">
              <p className="text-2xl font-bold text-red-500">65%</p>
              <p className="text-sm text-gray-600">High Stress</p>
            </div>
            <div className="absolute -top-6 -right-6 bg-white rounded-lg shadow-lg p-4 border">
              <p className="text-2xl font-bold text-orange-500">40%</p>
              <p className="text-sm text-gray-600">Dropouts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;