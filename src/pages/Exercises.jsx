import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Exercises = ({ favorites, toggleFavorite }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tümü");

  const categories = ["Tümü", "Göğüs", "Bacak", "Karın", "Sırt", "Kol", "Kardiyo"];

  const allExercises = [
    { id: 1, title: "Şınav (Push-up)", category: "Göğüs", difficulty: "Orta", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=500&auto=format&q=75" },
    { id: 2, title: "Squat", category: "Bacak", difficulty: "Başlangıç", image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=500&auto=format&q=75" },
    { id: 3, title: "Plank", category: "Karın", difficulty: "Orta", image: "https://plus.unsplash.com/premium_photo-1672352100050-65cb2ee4d818?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&q=75" },
    { id: 4, title: "Barfiks (Pull-up)", category: "Sırt", difficulty: "Zor", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT869mZxLuYG00zcsIEgImkf0jnicD-dwb1mA&s&auto=format&q=75" },
    { id: 5, title: "Dumbbell Curl", category: "Kol", difficulty: "Başlangıç", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=500&auto=format&q=75" },
    { id: 6, title: "Koşu Bandı", category: "Kardiyo", difficulty: "Başlangıç", image: "https://www.skechers.com.tr/blog/wp-content/uploads/2023/03/kosu-min-scaled.jpg" },
  ];

  const filteredExercises = allExercises.filter(ex => {
    const matchesSearch = ex.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === "Tümü" || ex.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="py-8 space-y-12">
      
      {/* Search & Categories */}
      <motion.section 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="space-y-8"
      >
        <div className="text-center">
          <h1 className="text-4xl font-black text-gray-800 dark:text-white">
            Antrenman <span className="text-emerald-500">Kütüphanesi</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg italic">
            "Sadece en iyiler, en iyisiyle çalışır."
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6 px-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <span className="text-2xl opacity-50 group-focus-within:opacity-100 transition-opacity">🔍</span>
            </div>
            <input 
              type="text" 
              placeholder="Egzersiz adı ara..."
              className="w-full pl-14 pr-6 py-5 bg-white dark:bg-gray-800 rounded-[2rem] shadow-xl border-2 border-transparent focus:border-emerald-500 focus:outline-none dark:text-white text-lg transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                  activeFilter === cat 
                    ? 'bg-emerald-500 text-white shadow-lg scale-110' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        <AnimatePresence mode='popLayout'>
          {filteredExercises.map((exercise) => (
            <motion.div 
              layout
              key={exercise.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-[2.5rem] overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 group hover:shadow-2xl transition-all relative"
            >
              <button 
                onClick={() => toggleFavorite(exercise.id)}
                className="absolute top-4 left-4 z-10 p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full shadow-lg transition-transform active:scale-75"
              >
                <span className="text-xl">
                  {favorites.includes(exercise.id) ? "❤️" : "🤍"}
                </span>
              </button>

              <div className="h-60 relative overflow-hidden">
                <img 
                  src={exercise.image} 
                  alt={exercise.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                  {exercise.difficulty}
                </div>
              </div>

              <div className="p-8">
                <p className="text-emerald-500 font-bold text-xs uppercase tracking-[0.2em] mb-2">
                  {exercise.category}
                </p>
                <h3 className="text-2xl font-black text-gray-800 dark:text-white mb-6">
                  {exercise.title}
                </h3>
                
                <Link 
                  to={`/exercise/${exercise.id}`}
                  className="block text-center w-full py-4 bg-gray-100 dark:bg-gray-700 hover:bg-emerald-500 hover:text-white text-gray-800 dark:text-gray-200 font-black rounded-2xl transition-all shadow-sm hover:shadow-emerald-500/20 active:scale-95"
                >
                  HAREKETİ İNCELE
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredExercises.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <p className="text-6xl mb-6">🏜️</p>
          <h2 className="text-2xl font-bold text-gray-400 italic">Aradığınız kriterlere uygun egzersiz bulunamadı.</h2>
        </motion.div>
      )}

    </div>
  );
};

export default Exercises;