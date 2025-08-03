"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../../../lib/utils";

const NewsletterSection = () => {
  return (
    <motion.section
      className="py-20 bg-gradient-to-br from-orange-500 via-amber-500 to-amber-600 text-white relative overflow-hidden"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={staggerContainer}
    >
      {/* Animated background with magical particles */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 0.8, 1],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />

        {/* Floating email icons */}
        <motion.div
          className="absolute top-1/4 left-1/4 text-4xl"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          📧
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 right-1/4 text-3xl"
          animate={{
            y: [0, 15, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ⭐
        </motion.div>

        <motion.div
          className="absolute top-1/3 right-1/5 text-2xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          💌
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 left-1/5 text-xl"
          animate={{
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          🎉
        </motion.div>

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-1/2 left-1/6 w-3 h-3 bg-yellow-300/60 rounded-full"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-1/2 right-1/6 w-4 h-4 bg-white/50 rotate-45"
          animate={{
            y: [0, 25, 0],
            rotate: [45, 405, 45],
          }}
          transition={{ duration: 7, repeat: Infinity }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp}>
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new
            products, exclusive sales, and special offers.
          </p>
        </motion.div>

        <motion.form
          className="max-w-md mx-auto flex space-x-4"
          variants={fadeInUp}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-xl text-slate-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/90 backdrop-blur-sm placeholder-slate-500"
          />
          <motion.button
            type="submit"
            className="px-8 py-4 bg-white text-orange-600 font-bold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Subscribe
          </motion.button>
        </motion.form>

        <motion.p className="text-sm text-white/70 mt-6" variants={fadeInUp}>
          We respect your privacy. Unsubscribe at any time.
        </motion.p>
      </div>
    </motion.section>
  );
};

export default NewsletterSection;
