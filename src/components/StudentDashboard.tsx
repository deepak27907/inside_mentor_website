import React from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';

const StudentDashboard = () => {
  const handleBackToHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Student Dashboard</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Welcome to your personalized InsideMentor dashboard! This is where students will access their mental health tracking, AI mentor, and personalized insights.
          </p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">Coming Soon Features:</h2>
          <ul className="text-left space-y-2 text-blue-800">
            <li>• Daily mood and stress tracking</li>
            <li>• AI-powered personalized recommendations</li>
            <li>• Academic performance correlation</li>
            <li>• 24/7 virtual mentor support</li>
            <li>• Progress visualization and insights</li>
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600">
            The student application is currently in development. Join our waitlist to be notified when it's ready!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleBackToHome}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </button>
            
            <button
              onClick={() => {
                const element = document.getElementById('students');
                if (element) {
                  window.location.href = '/#students';
                } else {
                  window.location.href = '/';
                }
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;