import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Nutrition = () => {
  const [meals, setMeals] = useState([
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
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Ara Öğün',
    time: '',
    kcal: '',
    protein: '',
    image: ''
  });

  const macros = {
    totalKcal: 3000,
    consumedKcal: meals.reduce((acc, meal) => acc + Number(meal.kcal), 0),
    protein: { 
      current: meals.reduce((acc, meal) => acc + Number(meal.protein.replace('g', '')), 0), 
      target: 220 
    },
    carbs: { current: 200, target: 280 },
    fats: { current: 35, target: 60 }
  };

  const handleAddMeal = (e) => {
    e.preventDefault();
    const newMeal = {
      id: Date.now(),
      ...formData,
      protein: formData.protein + 'g'
    };
    setMeals([...meals, newMeal]);
    setIsModalOpen(false);
    setFormData({ title: '', type: 'Ara Öğün', time: '', kcal: '', protein: '', image: '' });
  };

  const handleDelete = (id) => {
    setMeals(meals.filter(meal => meal.id !== id));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">
          Günlük <span className="text-emerald-500">Beslenme Planı</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Makro değerlerini ve öğün planını buradan yönetebilirsin.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="w-full md:w-1/3 text-center md:text-left md:border-r border-gray-200 dark:border-gray-700 md:pr-8">
            <p className="text-gray-500 dark:text-gray-400 font-semibold mb-2">Toplam Tüketilen</p>
            <h2 className="text-5xl font-black text-gray-800 dark:text-white">
              {macros.consumedKcal} <span className="text-2xl text-emerald-500 font-bold">/ {macros.totalKcal}</span>
            </h2>
            <p className="text-sm text-gray-500 mt-2">Kalan: {macros.totalKcal - macros.consumedKcal} kcal</p>
          </div>
          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">Protein</span>
                <span className="text-emerald-500">{macros.protein.current}g / {macros.protein.target}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${Math.min((macros.protein.current / macros.protein.target) * 100, 100)}%` }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">Karbonhidrat</span>
                <span className="text-blue-500">{macros.carbs.current}g / {macros.carbs.target}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '70%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">Yağ</span>
                <span className="text-yellow-500">{macros.fats.current}g / {macros.fats.target}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-yellow-500 h-full rounded-full" style={{ width: '58%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">🍽️ Günlük Menü</h2>
          <button onClick={() => setIsModalOpen(true)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg flex items-center gap-2 transition-all active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Yeni Besin Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {meals.map((meal) => (
              <motion.div key={meal.id} layout initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-lg overflow-hidden border border-transparent hover:border-emerald-500 transition-all group relative">
                <div className="relative h-48 overflow-hidden">
                  <img src={meal.image || "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=600"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold">{meal.time}</div>
                  <button onClick={() => handleDelete(meal.id)} className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                </div>
                <div className="p-6">
                  <p className="text-emerald-500 font-bold text-xs uppercase tracking-widest mb-1">{meal.type}</p>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 h-14 line-clamp-2">{meal.title}</h3>
                  <div className="flex justify-between items-center">
                    <div className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg text-sm font-black text-gray-800 dark:text-gray-200">{meal.kcal} kcal</div>
                    <div className="text-xs font-bold text-gray-500">🥩 {meal.protein} Protein</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="bg-white dark:bg-gray-800 rounded-[2.5rem] w-full max-w-lg p-8 shadow-2xl overflow-hidden relative">
              <h2 className="text-2xl font-black mb-6 text-gray-800 dark:text-white">Yeni Besin Kaydet</h2>
              <form onSubmit={handleAddMeal} className="space-y-4">
                <input required type="text" placeholder="Yemek Adı (Örn: Izgara Somon)" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="text" placeholder="Saat (Örn: 14:30)" className="bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                  <select className="bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
                    <option>Öğün 1</option><option>Öğün 2</option><option>Öğün 3</option><option>Öğün 4</option><option>Ara Öğün</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input required type="number" placeholder="Kalori (kcal)" className="bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500" value={formData.kcal} onChange={(e) => setFormData({...formData, kcal: e.target.value})} />
                  <input required type="number" placeholder="Protein (gram)" className="bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500" value={formData.protein} onChange={(e) => setFormData({...formData, protein: e.target.value})} />
                </div>
                <input type="url" placeholder="Resim URL (Opsiyonel)" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 font-bold text-gray-500 hover:bg-gray-100 rounded-2xl transition-colors">Vazgeç</button>
                  <button type="submit" className="flex-1 py-4 font-bold bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 transition-all">Listeye Ekle</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Nutrition;