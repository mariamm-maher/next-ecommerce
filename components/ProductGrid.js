"use client";

import { useState, useMemo } from "react";
import { Filter, SortAsc, Grid, List, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ModernProductCard from "./ModernProductCard";
import { fadeInUp, slideIn, staggerContainer } from "../lib/utils";

const ProductGrid = ({
  products,
  title = "Products",
  showFilters = true,
  showSort = true,
  categories = [],
}) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (product) =>
        product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [products, selectedCategory, sortBy, priceRange]);

  const sortOptions = [
    { value: "name", label: "Name A-Z" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "newest", label: "Newest First" },
  ];

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      initial="initial"
      animate="animate"
      variants={staggerContainer}
    >
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8"
        variants={fadeInUp}
      >
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
            {title}
          </h2>
          <p className="text-slate-600">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Controls */}
        <motion.div
          className="flex items-center space-x-4 mt-4 sm:mt-0"
          variants={slideIn}
        >
          {/* View Mode Toggle */}
          <div className="flex bg-slate-100 rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-all duration-200 ${
                viewMode === "grid"
                  ? "bg-white shadow-md text-coral-600"
                  : "hover:bg-slate-200 text-slate-500"
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-all duration-200 ${
                viewMode === "list"
                  ? "bg-white shadow-md text-coral-600"
                  : "hover:bg-slate-200 text-slate-500"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Sort Dropdown */}
          {showSort && (
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-slate-200 rounded-xl px-4 py-2 pr-8 focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all duration-200"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <SortAsc className="absolute right-2 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
            </div>
          )}

          {/* Filter Toggle */}
          {showFilters && (
            <button
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className="flex items-center space-x-2 bg-white border border-slate-200 rounded-xl px-4 py-2 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
          )}
        </motion.div>
      </motion.div>

      <div className="flex gap-6">
        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && showFilterPanel && (
            <motion.div
              className="w-64 card bg-white p-6 h-fit"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">
                  Filters
                </h3>
                <button
                  onClick={() => setShowFilterPanel(false)}
                  className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Category Filter */}
              {categories.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-md font-medium mb-3 text-slate-700">
                    Category
                  </h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center">
                        <input
                          type="radio"
                          name="category"
                          value={category.id}
                          checked={selectedCategory === category.id}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="mr-2 text-coral-600 focus:ring-coral-500"
                        />
                        <span className="text-sm text-slate-600">
                          {category.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="text-md font-medium mb-3 text-slate-700">
                  Price Range
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-20 px-2 py-1 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                    />
                    <span className="text-slate-400">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-20 px-2 py-1 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-full accent-coral-500"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setPriceRange([0, 1000]);
                }}
                className="w-full px-4 py-2 text-sm text-coral-600 border border-coral-600 rounded-lg hover:bg-coral-50 transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid/List */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <motion.div className="text-center py-16" variants={fadeInUp}>
              <div className="text-slate-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                No products found
              </h3>
              <p className="text-slate-600">
                Try adjusting your filters or search criteria.
              </p>
            </motion.div>
          ) : (
            <motion.div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1"
              }`}
              variants={staggerContainer}
            >
              {filteredProducts.map((product, index) => (
                <motion.div key={product.id} variants={fadeInUp} custom={index}>
                  <ModernProductCard
                    product={product}
                    className={viewMode === "list" ? "flex flex-row" : ""}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductGrid;
