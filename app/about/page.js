"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Target,
  Award,
  Heart,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "../../lib/utils";

const AboutPage = () => {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50"
      initial="initial"
      animate="animate"
      variants={staggerContainer}
    >
      {/* Hero Section */}
      <motion.section
        className="bg-gradient-to-r from-coral-500 to-amber-500 text-white py-20 relative overflow-hidden"
        variants={fadeInUp}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-coral-600/20 to-amber-600/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="flex items-center justify-center space-x-2 mb-6"
            variants={fadeInUp}
          >
            <motion.div
              className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Sparkles className="h-6 w-6 text-white" />
            </motion.div>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6"
            variants={fadeInUp}
          >
            About EcoShop
          </motion.h1>
          <motion.p
            className="text-xl text-coral-100 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Your trusted online marketplace for quality products at great prices
          </motion.p>
        </div>
      </motion.section>{" "}
      {/* Our Story */}
      <motion.section className="py-20" variants={fadeInUp}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-coral-500 to-amber-500 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            className="prose prose-lg mx-auto text-slate-600 leading-relaxed"
            variants={fadeInUp}
          >
            <p className="text-lg mb-6">
              Founded in 2020, EcoShop started with a simple mission: to make
              quality products accessible to everyone while providing an
              exceptional shopping experience. What began as a small online
              store has grown into a trusted marketplace serving thousands of
              customers worldwide.
            </p>

            <p className="text-lg mb-6">
              We believe that shopping should be convenient, secure, and
              enjoyable. That's why we've carefully curated our product
              selection to include only items that meet our high standards for
              quality, value, and customer satisfaction.
            </p>

            <p className="text-lg">
              Today, EcoShop continues to evolve, but our core values remain the
              same: putting our customers first, maintaining the highest quality
              standards, and building lasting relationships based on trust and
              reliability.
            </p>
          </motion.div>
        </div>
      </motion.section>
      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Customer First</h3>
              <p className="text-gray-600">
                Every decision we make is guided by what's best for our
                customers
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Quality Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards for every product we sell
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously improve to provide the best shopping experience
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Community</h3>
              <p className="text-gray-600">
                We're committed to giving back and supporting our community
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Statistics */}
      <motion.section className="py-20 bg-white" variants={fadeInUp}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              By the Numbers
            </h2>
            <p className="text-lg text-slate-600">
              Our impact and achievements
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            variants={staggerContainer}
          >
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-4xl font-bold bg-gradient-to-r from-coral-500 to-coral-600 bg-clip-text text-transparent mb-2">
                50K+
              </div>
              <p className="text-slate-600">Happy Customers</p>
            </motion.div>
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-4xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-2">
                10K+
              </div>
              <p className="text-slate-600">Products Sold</p>
            </motion.div>
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-4xl font-bold bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent mb-2">
                99%
              </div>
              <p className="text-slate-600">Customer Satisfaction</p>
            </motion.div>
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-4xl font-bold bg-gradient-to-r from-slate-500 to-slate-600 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <p className="text-slate-600">Customer Support</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
      {/* Call to Action */}
      <motion.section
        className="py-20 bg-gradient-to-r from-coral-500 to-amber-500 text-white relative overflow-hidden"
        variants={fadeInUp}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-coral-600/20 to-amber-600/20" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            variants={fadeInUp}
          >
            Ready to Start Shopping?
          </motion.h2>
          <motion.p className="text-xl mb-8 text-coral-100" variants={fadeInUp}>
            Join thousands of satisfied customers and discover amazing products
            at great prices
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
          >
            <Link
              href="/shop"
              className="btn btn-secondary bg-white text-coral-600 hover:bg-coral-50"
            >
              Start Shopping
            </Link>
            <Link
              href="/contact"
              className="btn btn-outline border-white text-white hover:bg-white hover:text-coral-600"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default AboutPage;
