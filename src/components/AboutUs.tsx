import React from 'react';
import { Target, Eye, Heart, Lightbulb } from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Empathy First",
      description: "We understand the unique challenges students face and approach every solution with compassion."
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Innovation",
      description: "Leveraging cutting-edge AI to create meaningful impact in student mental health."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Results Driven", 
      description: "Focused on measurable outcomes that improve student wellbeing and academic success."
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: "Transparency",
      description: "Building trust through open communication and ethical data practices."
    }
  ];

  const founders = [
    {
      name: "Deepak Bairwa",
      role: "Co-Founder & CEO",
      image: "👨‍💼",
      description: "Former student who experienced coaching pressure firsthand. Passionate about creating systemic change in education."
    },
    {
      name: "Ashish Raj",
      role: "Co-Founder & CTO", 
      image: "👨‍💻",
      description: "AI researcher with a mission to make mental health support accessible to every student through technology."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Our Story
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              InsideMentor was born from personal experience. As students in competitive coaching institutes, 
              we witnessed too many bright minds struggle silently with mental health challenges while chasing academic dreams.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              We realized that the gap wasn't just in academic support, but in understanding and addressing 
              the emotional journey of learning. That's when we decided to build the solution we wished we had.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-blue-50 rounded-2xl p-8">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6">
              <Target className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              To revolutionize student support in coaching institutes by making mental health monitoring 
              as systematic and data-driven as academic tracking, ensuring no student struggles alone.
            </p>
          </div>

          <div className="bg-green-50 rounded-2xl p-8">
            <div className="w-16 h-16 bg-green-500 text-white rounded-xl flex items-center justify-center mb-6">
              <Eye className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              A world where every student has access to personalized mental health support, 
              enabling them to achieve their full potential while maintaining emotional wellbeing.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founders */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet the Founders</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-6xl mb-4">{founder.image}</div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">{founder.name}</h4>
                <p className="text-blue-600 font-semibold mb-4">{founder.role}</p>
                <p className="text-gray-700 leading-relaxed">{founder.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;