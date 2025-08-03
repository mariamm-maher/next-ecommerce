"use client";

import { Truck, Shield, Headphones, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../../../lib/utils";

const FeaturesSection = () => {
  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free shipping on orders over $100",
      color: "from-orange-500 to-red-500",
      delay: 0.1,
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Your payment information is safe and secure",
      color: "from-emerald-500 to-teal-500",
      delay: 0.2,
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Get help whenever you need it",
      color: "from-violet-500 to-purple-500",
      delay: 0.3,
    },
    {
      icon: RefreshCw,
      title: "Easy Returns",
      description: "30-day return policy on all items",
      color: "from-amber-500 to-orange-500",
      delay: 0.4,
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
            Why Choose EcoShop?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            We're committed to providing the best shopping experience with
            modern technology and exceptional service
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              custom={feature.delay}
              className="text-center group"
            >
              <motion.div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon className="h-10 w-10 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default FeaturesSection;
