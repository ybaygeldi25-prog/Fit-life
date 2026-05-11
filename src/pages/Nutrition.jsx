import React from 'react';
import { motion } from 'framer-motion';

const Nutrition = () => {
  const macros = {
    totalKcal: 3000,
    consumedKcal: 1956,
    protein: { current: 182, target: 220 },
    carbs: { current: 200, target: 280 },
    fats: { current: 35, target: 60 }
  };

  const meals = [
    { 
      id: 1, 
      type: "1. Öğün", 
      time: "08:30",
      title: "Makarna, Brokoli & Tavuk Göğsü", 
      kcal: 469, 
      protein: "43g", 
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600" 
    },
    { 
      id: 2, 
      type: "2. Öğün", 
      time: "12:00",
      title: "Ton Balığı, Ekmek & Meyve Suyu", 
      kcal: 634, 
      protein: "43g", 
      image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=600" 
    },
    { 
      id: 3, 
      type: "3. Öğün", 
      time: "15:30",
      title: "Tavuk Göğsü & Bulgur (Pirinç)", 
      kcal: 443, 
      protein: "47g", 
      image: "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?q=80&w=600" 
    },
    { 
      id: 4, 
      type: "4. Öğün", 
      time: "19:00",
      title: "Haşlanmış Fasulye & Tavuk Göğsü", 
      kcal: 410, 
      protein: "49g", 
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600" 
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-8 space-y-12"
    >
      <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">
          Günlük <span className="text-emerald-500">Beslenme Planı</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Beslenme, performansın temel taşıdır. Bugünkü makro değerlerini ve öğün planını buradan takip edebilirsin.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="w-full md:w-1/3 text-center md:text-left md:border-r border-gray-200 dark:border-gray-700 md:pr-8">
            <p className="text-gray-500 dark:text-gray-400 font-semibold mb-2">Alınan / Hedef Kalori</p>
            <h2 className="text-5xl font-black text-gray-800 dark:text-white">
              {macros.consumedKcal} <span className="text-2xl text-emerald-500 font-bold">/ {macros.totalKcal}</span>
            </h2>
            <p className="text-sm text-gray-500 mt-2 font-medium">Kalan: {macros.totalKcal - macros.consumedKcal} kcal</p>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700 dark:text-gray-300">Protein</span>
                <span className="text-emerald-500">{macros.protein.current}g / {macros.protein.target}g</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(macros.protein.current / macros.protein.target) * 100}%` }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="bg-emerald-500 h-full rounded-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700 dark:text-gray-300">Karbonhidrat</span>
                <span className="text-blue-500">{macros.carbs.current}g / {macros.carbs.target}g</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(macros.carbs.current / macros.carbs.target) * 100}%` }}
                  transition={{ duration: 1.5, delay: 0.7 }}
                  className="bg-blue-500 h-full rounded-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700 dark:text-gray-300">Yağ</span>
                <span className="text-yellow-500">{macros.fats.current}g / {macros.fats.target}g</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(macros.fats.current / macros.fats.target) * 100}%` }}
                  transition={{ duration: 1.5, delay: 0.9 }}
                  className="bg-yellow-500 h-full rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2">
          🍽️ Günlük Menü
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {meals.map((meal) => (
            <motion.div 
              key={meal.id}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden border border-transparent hover:border-emerald-500 transition-colors duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={meal.image} 
                  alt={meal.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {meal.time}
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-emerald-500 font-bold text-sm mb-1 uppercase tracking-wider">{meal.type}</p>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 line-clamp-2">{meal.title}</h3>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-lg">
                    <span className="text-gray-800 dark:text-gray-200 font-black">{meal.kcal}</span>
                    <span className="text-xs text-gray-500 ml-1">kcal</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    🥩 {meal.protein} Protein
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Nutrition;