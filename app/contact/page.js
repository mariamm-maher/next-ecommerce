"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "../../lib/utils";

const ContactPage = () => {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50"
      initial="initial"
      animate="animate"
      variants={staggerContainer}
    >
      {/* Hero Section */}
      <motion.div
        className="bg-gradient-to-r from-coral-500 to-amber-500 text-white py-20 relative overflow-hidden"
        variants={fadeInUp}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-coral-600/20 to-amber-600/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="flex items-center justify-center space-x-2 mb-6"
            variants={fadeInUp}
          >
            <motion.div
              className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <MessageCircle className="h-6 w-6 text-white" />
            </motion.div>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            variants={fadeInUp}
          >
            Contact Us
          </motion.h1>
          <motion.p
            className="text-xl text-coral-100 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Have a question or need help? We're here to assist you. Get in touch
            with our friendly customer service team.
          </motion.p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <motion.div className="lg:col-span-1" variants={fadeInUp}>
            <div className="card bg-white p-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-6">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <motion.div
                  className="flex items-start space-x-4"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gradient-to-br from-coral-500 to-coral-600 p-3 rounded-2xl shadow-lg shadow-coral-500/25">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">Email</h3>
                    <p className="text-slate-600">support@ecoshop.com</p>
                    <p className="text-slate-600">sales@ecoshop.com</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-3 rounded-2xl shadow-lg shadow-amber-500/25">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">Phone</h3>
                    <p className="text-slate-600">+1 (555) 123-4567</p>
                    <p className="text-slate-600">+1 (555) 987-6543</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gradient-to-br from-slate-500 to-slate-600 p-3 rounded-2xl shadow-lg shadow-slate-500/25">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">Address</h3>
                    <p className="text-slate-600">123 Commerce Street</p>
                    <p className="text-slate-600">New York, NY 10001</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-2xl shadow-lg shadow-emerald-500/25">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">
                      Business Hours
                    </h3>
                    <p className="text-slate-600">
                      Mon - Fri: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-slate-600">
                      Sat - Sun: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Quick Links */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="font-medium text-gray-900 mb-4">Quick Help</h3>
                <div className="space-y-2">
                  <a
                    href="#"
                    className="block text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Track Your Order
                  </a>
                  <a
                    href="#"
                    className="block text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Return & Exchange Policy
                  </a>
                  <a
                    href="#"
                    className="block text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Shipping Information
                  </a>
                  <a
                    href="#"
                    className="block text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Size Guide
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div className="lg:col-span-2" variants={fadeInUp}>
            <div className="card bg-white p-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-6">
                Send us a Message
              </h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all duration-200"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all duration-200"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all duration-200"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all duration-200">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Product Question</option>
                    <option>Technical Issue</option>
                    <option>Billing Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full btn btn-primary bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
