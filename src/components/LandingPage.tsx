import React, { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Problem from './Problem';
import Solution from './Solution';
import ForInstitutes from './ForInstitutes';
import ForStudents from './ForStudents';
import AboutUs from './AboutUs';
import Footer from './Footer';
import DemoRequestModal from './DemoRequestModal';
import InstituteLoginModal from './InstituteLoginModal';

const LandingPage = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        onDemoRequest={() => setIsDemoModalOpen(true)}
        onInstituteLogin={() => setIsLoginModalOpen(true)}
      />
      
      <Hero onDemoRequest={() => setIsDemoModalOpen(true)} />
      <Problem />
      <Solution />
      <ForInstitutes onDemoRequest={() => setIsDemoModalOpen(true)} />
      <ForStudents />
      <AboutUs />
      <Footer />

      <DemoRequestModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)} 
      />
      <InstituteLoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
};

export default LandingPage;