"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Truck, Award } from "lucide-react";
import { fadeInUp, slideInLeft, slideInRight } from "../../../lib/utils";

const HeroSection = () => {
  const trustFeatures = [
    { icon: Shield, text: "Secure & Safe" },
    { icon: Truck, text: "Fast Delivery" },
    { icon: Award, text: "Premium Quality" },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/30 to-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-coral-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-200/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Column - Content */}
          <motion.div
            className="text-center lg:text-left space-y-8"
            initial="initial"
            animate="animate"
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 1, transition: { staggerChildren: 0.2 } },
            }}
          >
            {/* Trust badges */}
            <motion.div
              className="flex justify-center lg:justify-start items-center space-x-4 text-sm text-slate-600"
              variants={fadeInUp}
            >
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="font-medium">4.9/5 from 12,000+ reviews</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              variants={slideInLeft}
            >
              <span className="text-slate-900">Discover</span>{" "}
              <span className="bg-gradient-to-r from-orange-500 to-coral-600 bg-clip-text text-transparent">
                Premium
              </span>
              <br />
              <span className="text-slate-700">Products</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-2xl"
              variants={fadeInUp}
            >
              Curated collection of high-quality products delivered straight to
              your door. Experience the difference with our premium selection
              and exceptional service.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              variants={fadeInUp}
            >
              <motion.button
                className="group bg-gradient-to-r from-orange-500 to-coral-600 hover:from-orange-600 hover:to-coral-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>

              <motion.button
                className="group border-2 border-slate-300 hover:border-orange-400 text-slate-700 hover:text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 hover:bg-orange-50"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Browse Categories</span>
              </motion.button>
            </motion.div>

            {/* Trust features */}
            <motion.div
              className="flex flex-wrap gap-6 justify-center lg:justify-start pt-8"
              variants={fadeInUp}
            >
              {trustFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-2 text-slate-600"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-4 h-4 text-orange-600" />
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Hero Image/Visual */}
          <motion.div
            className="relative"
            initial="initial"
            animate="animate"
            variants={slideInRight}
          >
            {/* Main hero visual container */}
            <div className="relative">
              {/* Floating product cards */}
              <motion.div
                className="relative w-full h-96 md:h-[500px] flex items-center justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Main product showcase */}
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-sm">
                  <div className="w-full h-48 bg-gradient-to-br from-orange-100 to-coral-100 rounded-2xl mb-6 flex items-center justify-center">
                    <div className="text-6xl">📱</div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Premium Smartphone
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Latest technology meets elegant design
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-600">
                      $699
                    </span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  className="absolute -top-8 -right-8 bg-white rounded-xl shadow-lg p-4"
                  animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                >
                  <div className="text-2xl">🎧</div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-8 bg-white rounded-xl shadow-lg p-4"
                  animate={{ y: [0, -10, 0], rotate: [0, -3, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                >
                  <div className="text-2xl">⌚</div>
                </motion.div>

                <motion.div
                  className="absolute top-16 -left-16 bg-white rounded-xl shadow-lg p-3"
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                >
                  <div className="text-xl">💻</div>
                </motion.div>
              </motion.div>

              {/* Special offer badge */}
              <motion.div
                className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                30% OFF - Limited Time
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom section - Social proof */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="text-slate-600 mb-8">
            Trusted by thousands of customers worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
            {/* Brand logos placeholder - replace with actual logos */}
            <div className="h-8 w-24 bg-slate-300 rounded"></div>
            <div className="h-8 w-28 bg-slate-300 rounded"></div>
            <div className="h-8 w-20 bg-slate-300 rounded"></div>
            <div className="h-8 w-32 bg-slate-300 rounded"></div>
            <div className="h-8 w-24 bg-slate-300 rounded"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
