"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "../../../components/ProductCard";
import { products } from "../../../lib/data";
import { fadeInUp, staggerContainer } from "../../../lib/utils";

const FeaturedProductsSection = () => {
  // Get featured products (first 8 products)
  const featuredProducts = products.slice(0, 8);

  return (
    <motion.section
      className="py-20"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-16" variants={fadeInUp}>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium products that our
            customers love
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={staggerContainer}
        >
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              variants={fadeInUp}
              custom={index * 0.1}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="text-center" variants={fadeInUp}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/shop"
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold px-6 py-3 rounded-xl hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 inline-flex items-center"
            >
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FeaturedProductsSection;
