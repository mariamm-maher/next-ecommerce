"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories, products } from "../../lib/data";
import { fadeInUp, staggerContainer } from "../../lib/utils";

const CategoriesPage = () => {
  const categoryStats = categories.map((category) => {
    const productCount =
      category.id === "all"
        ? products.length
        : products.filter((product) => product.category === category.id).length;

    return {
      ...category,
      productCount,
      href: category.id === "all" ? "/shop" : `/shop?category=${category.id}`,
    };
  });

  const categoryIcons = {
    all: "🛍️",
    electronics: "📱",
    clothing: "👕",
    accessories: "👜",
    footwear: "👟",
    home: "🏠",
    fitness: "💪",
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50"
      initial="initial"
      animate="animate"
      variants={staggerContainer}
    >
      {/* Hero Section */}
      <motion.div
        className="bg-gradient-to-r from-coral-500 to-amber-500 text-white py-20"
        variants={fadeInUp}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            variants={fadeInUp}
          >
            Shop by Category
          </motion.h1>
          <motion.p
            className="text-xl text-coral-100 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Browse our wide selection of products organized by category.
          </motion.p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={staggerContainer}
        >
          {categoryStats.map((category, index) => (
            <motion.div key={category.id} variants={fadeInUp} custom={index}>
              <Link href={category.href}>
                <motion.div
                  className="card card-hover bg-white p-8 text-center group cursor-pointer relative overflow-hidden"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-coral-50 to-amber-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <motion.div
                      className="text-6xl mb-4"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {categoryIcons[category.id] || "📦"}
                    </motion.div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-coral-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-slate-600 mb-4">
                      {category.description}
                    </p>
                    <p className="text-sm text-slate-500 mb-4">
                      {productCount} products
                    </p>
                    <div className="inline-flex items-center text-coral-600 font-medium group-hover:text-coral-700 transition-colors">
                      Shop Now
                      <svg
                        className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CategoriesPage;
