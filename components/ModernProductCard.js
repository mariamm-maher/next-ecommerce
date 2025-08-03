"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ShoppingCart, Heart, Star, Eye, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../contexts/CartContext";

const ProductCard = ({ product, className = "" }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "text-amber-400 fill-current"
            : "text-slate-300"
        }`}
      />
    ));
  };

  return (
    <motion.div
      className={`group relative ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      <div className="card card-hover overflow-hidden bg-white border border-slate-100 hover:border-slate-200 transition-all duration-300">
        <Link href={`/products/${product.id}`}>
          <div className="relative overflow-hidden">
            {/* Product Image */}
            <div className="aspect-square relative bg-slate-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className={`object-cover transition-all duration-500 group-hover:scale-110 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {!imageLoaded && (
                <motion.div
                  className="absolute inset-0 bg-slate-200 flex items-center justify-center"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <div className="w-16 h-16 bg-slate-300 rounded-2xl flex items-center justify-center">
                    <div className="spinner"></div>
                  </div>
                </motion.div>
              )}

              {/* Gradient Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Floating Action Buttons */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  className="absolute top-4 right-4 flex flex-col space-y-2"
                  initial={{ opacity: 0, scale: 0.8, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.button
                    onClick={handleWishlist}
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group/btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart
                      className={`h-4 w-4 transition-colors ${
                        isWishlisted
                          ? "text-red-500 fill-current"
                          : "text-slate-600 group-hover/btn:text-red-500"
                      }`}
                    />
                  </motion.button>

                  <motion.button
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group/btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Eye className="h-4 w-4 text-slate-600 group-hover/btn:text-orange-500 transition-colors" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stock Badges */}
            <div className="absolute top-4 left-4">
              {product.stock < 5 && product.stock > 0 && (
                <motion.div
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  Only {product.stock} left
                </motion.div>
              )}
              {product.stock === 0 && (
                <motion.div
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  Out of Stock
                </motion.div>
              )}
            </div>

            {/* Quick Add Button - Bottom Overlay */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl ${
                      product.stock === 0
                        ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600"
                    }`}
                    whileHover={product.stock > 0 ? { scale: 1.02 } : {}}
                    whileTap={product.stock > 0 ? { scale: 0.98 } : {}}
                  >
                    {product.stock === 0 ? (
                      "Out of Stock"
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        <span>Quick Add</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Product Info */}
          <div className="p-6">
            <div className="mb-3">
              <h3 className="text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-orange-600 transition-colors duration-200">
                {product.name}
              </h3>
              <p className="text-sm text-slate-500 capitalize font-medium mt-1">
                {product.category}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-3">
              <div className="flex">{renderStars(product.rating)}</div>
              <span className="text-sm text-slate-600 font-medium">
                ({product.reviews})
              </span>
            </div>

            {/* Price and Add to Cart */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <motion.button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`p-3 rounded-xl font-medium transition-all duration-200 ${
                  product.stock === 0
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl"
                }`}
                whileHover={product.stock > 0 ? { scale: 1.05 } : {}}
                whileTap={product.stock > 0 ? { scale: 0.95 } : {}}
              >
                <ShoppingCart className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
