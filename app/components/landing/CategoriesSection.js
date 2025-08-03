"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../../../lib/utils";

const CategoriesSection = () => {
  const categories = [
    {
      name: "Electronics",
      icon: "📱",
      href: "/shop?category=electronics",
      gradient: "from-orange-500 to-red-500",
    },
    {
      name: "Clothing",
      icon: "👕",
      href: "/shop?category=clothing",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      name: "Accessories",
      icon: "👜",
      href: "/shop?category=accessories",
      gradient: "from-violet-500 to-purple-500",
    },
    {
      name: "Footwear",
      icon: "👟",
      href: "/shop?category=footwear",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      name: "Home & Garden",
      icon: "🏠",
      href: "/shop?category=home",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      name: "Fitness",
      icon: "💪",
      href: "/shop?category=fitness",
      gradient: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <motion.section
      className="py-20 bg-gradient-to-b from-slate-50 to-white"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-16" variants={fadeInUp}>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Find exactly what you're looking for in our carefully organized
            categories
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={staggerContainer}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={fadeInUp}
              custom={index * 0.1}
            >
              <Link
                href={category.href}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 p-8 text-center group block"
              >
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mx-auto mb-4 text-2xl shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-200">
                  {category.name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CategoriesSection;
