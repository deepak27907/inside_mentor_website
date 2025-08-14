import React from 'react';
import { Users, AlertCircle, TrendingDown, ArrowRight } from 'lucide-react';

interface ForInstitutesProps {
  onDemoRequest: () => void;
}

const ForInstitutes: React.FC<ForInstitutesProps> = ({ onDemoRequest }) => {
  const painPoints = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Scale Challenge",
      description: "Managing hundreds of students' mental health individually is impossible"
    },
    {
      icon: <AlertCircle className="h-6 w-6" />,
      title: "Early Detection",
      description: "Identifying at-risk students before they reach a crisis point"
    },
    {
      icon: <TrendingDown className="h-6 w-6" />,
      title: "Retention Issues",
      description: "Losing students due to unaddressed mental health challenges"
    }
  ];

  return (
    <section id="institutes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Built for
              <span className="text-blue-600"> Coaching Institutes</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Transform your institute into a supportive environment where student mental health 
              is prioritized alongside academic excellence.
            </p>

            <div className="space-y-6 mb-8">
              {painPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{point.title}</h3>
                    <p className="text-gray-600">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={onDemoRequest}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold text-lg flex items-center space-x-2 transform hover:scale-105 shadow-lg"
            >
              <span>Schedule a Demo</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* Dashboard Mockup */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-blue-600 text-white p-4">
                  <h3 className="text-lg font-semibold">Institute Dashboard</h3>
                </div>
                
                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <p className="text-2xl font-bold text-green-600">85%</p>
                      <p className="text-sm text-green-700">Wellbeing Score</p>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <p className="text-2xl font-bold text-red-600">12</p>
                      <p className="text-sm text-red-700">At-Risk Students</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Student Engagement</span>
                      <span className="text-sm text-gray-500">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForInstitutes;