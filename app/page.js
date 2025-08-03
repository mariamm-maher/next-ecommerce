"use client";

import {
  HeroSection,
  FeaturesSection,
  CategoriesSection,
  FeaturedProductsSection,
  NewsletterSection,
} from "./components/landing";

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <FeaturesSection />
      <FeaturedProductsSection />
      <CategoriesSection />
      <NewsletterSection />
    </div>
  );
};

export default HomePage;
