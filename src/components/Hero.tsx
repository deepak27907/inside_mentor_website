import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onDemoRequest: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDemoRequest }) => {
  const handleStudentLogin = () => {
    window.location.href = '/student-dashboard';
  };

  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Student
            <span className="text-blue-600"> Mental Health </span>
            with AI-Powered Insights
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Help coaching institutes identify struggling students early, provide personalized support, 
            and create a culture of mental wellness with our comprehensive tracking platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={onDemoRequest}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold text-lg flex items-center space-x-2 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>Request a Demo</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            
            <button 
              onClick={handleStudentLogin}
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-all duration-300 font-semibold text-lg flex items-center space-x-2 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>Student Login</span>
              <Play className="h-5 w-5" />
            </button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-4 transform hover:scale-105 transition-transform duration-500">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl h-64 md:h-96 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="h-8 w-8" />
                  </div>
                  <p className="text-lg font-medium">Dashboard Preview</p>
                  <p className="text-sm opacity-90">See InsideMentor in action</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 bg-green-500 text-white p-3 rounded-lg shadow-lg animate-bounce">
              <span className="font-semibold">98% Accuracy</span>
            </div>
            <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-lg shadow-lg animate-bounce" style={{ animationDelay: '1s' }}>
              <span className="font-semibold">AI Powered</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;