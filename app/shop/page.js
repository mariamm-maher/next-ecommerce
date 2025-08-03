"use client";

import { motion } from "framer-motion";
import ProductGrid from "../../components/ProductGrid";
import { products, categories } from "../../lib/data";
import { fadeInUp } from "../../lib/utils";

const ShopPage = () => {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50"
      initial="initial"
      animate="animate"
      variants={fadeInUp}
    >
      {/* Hero Section */}
      <motion.div
        className="bg-gradient-to-r from-coral-500 to-amber-500 text-white py-16"
        variants={fadeInUp}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            variants={fadeInUp}
          >
            Shop All Products
          </motion.h1>
          <motion.p
            className="text-xl text-coral-100 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Discover amazing products at unbeatable prices. Free shipping on
            orders over $50!
          </motion.p>
        </div>
      </motion.div>

      <ProductGrid
        products={products}
        title="All Products"
        categories={categories}
        showFilters={true}
        showSort={true}
      />
    </motion.div>
  );
};

export default ShopPage;
