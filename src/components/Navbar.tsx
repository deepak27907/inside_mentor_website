import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

interface NavbarProps {
  onDemoRequest: () => void;
  onInstituteLogin: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onDemoRequest, onInstituteLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleStudentLogin = () => {
    window.location.href = '/student-dashboard';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg backdrop-blur-sm' : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">InsideMentor</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('problem')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Problem
            </button>
            <button 
              onClick={() => scrollToSection('solution')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Solution
            </button>
            <button 
              onClick={() => scrollToSection('institutes')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              For Institutes
            </button>
            <button 
              onClick={() => scrollToSection('students')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              For Students
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              About
            </button>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={handleStudentLogin}
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Student Login
            </button>
            <button 
              onClick={onInstituteLogin}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Institute Login
            </button>
            <button 
              onClick={onDemoRequest}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Request Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('problem')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Problem
              </button>
              <button 
                onClick={() => scrollToSection('solution')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Solution
              </button>
              <button 
                onClick={() => scrollToSection('institutes')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                For Institutes
              </button>
              <button 
                onClick={() => scrollToSection('students')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                For Students
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                About
              </button>
              <hr className="border-gray-200" />
              <button 
                onClick={handleStudentLogin}
                className="text-left text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Student Login
              </button>
              <button 
                onClick={onInstituteLogin}
                className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Institute Login
              </button>
              <button 
                onClick={onDemoRequest}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center"
              >
                Request Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;