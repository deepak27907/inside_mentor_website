import React, { useState } from 'react';
import { Heart, Star, ArrowRight } from 'lucide-react';

const ForStudents = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the email to your backend
    console.log('Waitlist signup:', email);
    setIsSubmitted(true);
    setEmail('');
  };

  const userStories = [
    {
      name: "Priya",
      image: "👩‍🎓",
      story: "I was struggling with JEE prep stress, but InsideMentor helped me identify my triggers and develop healthy coping strategies. My performance improved by 30%!",
      achievement: "Improved performance by 30%"
    },
    {
      name: "Sameer", 
      image: "👨‍🎓",
      story: "The AI mentor was like having a friend who understood exactly what I was going through. It guided me through my lowest moments and helped me bounce back stronger.",
      achievement: "Successfully cleared NEET"
    }
  ];

  return (
    <section id="students" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            For Students, By
            <span className="text-green-500"> Students</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from students who transformed their academic journey with InsideMentor's support.
          </p>
        </div>

        {/* User Stories */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {userStories.map((user, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">{user.image}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-4 italic">"{user.story}"</p>
              
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center">
                  <Heart className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-green-700 font-semibold">{user.achievement}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Waitlist Form */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Join the Waitlist</h3>
            <p className="text-gray-600">Be among the first students to experience InsideMentor</p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-all duration-300 font-semibold flex items-center justify-center space-x-2 transform hover:scale-105"
              >
                <span>Join Waitlist</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">You're on the list!</h4>
              <p className="text-gray-600">We'll notify you when InsideMentor is ready for students.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ForStudents;