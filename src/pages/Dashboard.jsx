import React from 'react';
import { motion } from 'framer-motion';

const Dashboard = ({ favorites = [], workoutHistory = [] }) => {
  
  const exerciseNames = {
    1: "Şınav (Push-up)",
    2: "Squat",
    3: "Plank",
    4: "Barfiks (Pull-up)",
    5: "Dumbbell Curl",
    6: "Koşu Bandı"
  };

  const user = {
    name: "Cristiano Ronaldo",
    goal: "Maksimum Kondisyon & Düşük Yağ Oranı",
    level: "Elite / GOAT",
    workoutsCompleted: 11000 + workoutHistory.length, 
    caloriesBurned: (11000 * 600) + workoutHistory.reduce((sum, item) => sum + item.kcal, 0), 
    activeDays: 365 * 10 
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-6 space-y-10"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-8 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white leading-tight">
            Hoş Geldin, <br className="md:hidden" />
            <span className="text-emerald-500">{user.name}</span>
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 italic font-medium">"Disiplin, hedeflerle başarı arasındaki köprüdür."</p>
        </div>
        
        <motion.div 
          whileHover={{ scale: 1.05, rotate: 5 }}
          className="h-32 w-32 bg-gray-100 dark:bg-gray-800 rounded-full border-8 border-emerald-500 overflow-hidden shadow-2xl self-center md:self-auto"
        >
          <img 
            src="https://imageio.forbes.com/specials-images/imageserve/645ea1c4fce09061884bd21c/0x0.jpg?format=jpg&crop=2774,2772,x925,y0,safe&height=416&width=416&fit=bounds"
            alt={user.name} 
            className="w-full h-full object-cover" 
          />
        </motion.div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
          <p className="text-emerald-100 text-[10px] font-black uppercase tracking-widest mb-1">Toplam Antrenman</p>
          <h3 className="text-4xl font-black italic">{user.workoutsCompleted.toLocaleString()}</h3>
          <span className="absolute -right-4 -bottom-4 text-8xl opacity-10">🔥</span>
        </div>
        
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
          <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest mb-1">Yakılan Kalori</p>
          <h3 className="text-4xl font-black italic">{Math.floor(user.caloriesBurned / 1000).toLocaleString()} K</h3>
          <span className="absolute -right-4 -bottom-4 text-8xl opacity-10">⚡</span>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
          <p className="text-purple-100 text-[10px] font-black uppercase tracking-widest mb-1">Aktif Gün</p>
          <h3 className="text-4xl font-black italic">{user.activeDays.toLocaleString()}</h3>
          <span className="absolute -right-4 -bottom-4 text-8xl opacity-10">📅</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="lg:col-span-1 space-y-8">
          
          {/* Weekly Goal Progress */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-black mb-6 text-gray-800 dark:text-white flex items-center gap-3">🎯 Hedef</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-end mb-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Haftalık İlerleme</span>
                <span className="text-xl font-black text-emerald-500">
                  {Math.min(100, workoutHistory.length * 20)}% 
                </span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${Math.min(100, workoutHistory.length * 20)}%` }} 
                  className="bg-emerald-500 h-full rounded-full shadow-[0_0_15px_rgba(16,185,129,0.4)]" 
                />
              </div>
            </div>
          </div>

          {/* Favorites List */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-black mb-6 text-gray-800 dark:text-white flex items-center gap-3">❤️ Favoriler</h2>
            {favorites.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {favorites.map(id => (
                  <span key={id} className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black rounded-lg border border-emerald-500/20 uppercase tracking-wider">
                    {exerciseNames[id] || "Egzersiz"}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic font-medium">Henüz favori seçilmedi.</p>
            )}
          </div>
        </motion.div>

        {/* Activity Table */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <h2 className="text-xl font-black mb-6 text-gray-800 dark:text-white flex items-center gap-3 uppercase tracking-tighter">
            <span className="text-emerald-500">⏱️</span> Son Kayıtların
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-gray-100 dark:border-gray-700">
                  <th className="pb-4 pl-2">Antrenman</th>
                  <th className="pb-4">Tarih</th>
                  <th className="pb-4">Kazanım</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                {workoutHistory.length > 0 ? (
                  workoutHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all group">
                      <td className="py-5 pl-2">
                        <p className="font-black text-gray-900 dark:text-white text-sm group-hover:text-emerald-500 transition-colors">{item.activity}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.type}</p>
                      </td>
                      <td className="py-5 text-xs font-bold dark:text-gray-400">{item.date}</td>
                      <td className="py-5">
                        <span className="px-3 py-1 bg-emerald-500 text-white font-black rounded-xl text-[10px] shadow-lg shadow-emerald-500/20">
                          +{item.kcal} KCAL
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-gray-400 italic font-medium">
                      Henüz tamamlanmış bir antrenman yok. <br />
                      Hadi, antrenman kütüphanesine git ve ilk kaydını oluştur!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;