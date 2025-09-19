// pages/Home.jsx
import React from 'react';
import HeroSection from '../components/HeroSection';
import ShoppingSection from '../components/ShoppingSection';
import ReviewsSection from '../components/ReviewsSection';
import AuthModal from './AuthModal';

const Home = () => {
  return (
    <>
      <HeroSection />
      <ShoppingSection />
      <ReviewsSection />
      <AuthModal/>
      
    </>
  );
};

export default Home;
