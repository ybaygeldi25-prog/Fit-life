import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative h-[650px] flex items-center justify-center rounded-[3rem] overflow-hidden shadow-2xl mx-2 md:mx-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80" 
          alt="Fitness Motivation" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 px-4 w-full max-w-4xl flex flex-col items-center text-center">
          <motion.h1 
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-8xl font-black text-white leading-tight tracking-tighter"
          >
            Sınırlarını <span className="text-emerald-500 italic">Zorla</span>
          </motion.h1>
          <motion.p 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 text-xl md:text-2xl text-gray-200 max-w-2xl font-medium"
          >
            Dünya standartlarında antrenman ve beslenme planlarıyla potansiyelini keşfet.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex flex-wrap gap-6 justify-center"
          >
            <Link to="/exercises" className="bg-emerald-500 hover:bg-emerald-600 text-white px-12 py-5 rounded-full font-black text-lg transition-all shadow-xl hover:scale-105 active:scale-95">
              Hemen Başla
            </Link>
            <Link to="/nutrition" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 px-12 py-5 rounded-full font-black text-lg transition-all hover:scale-105 active:scale-95">
              Beslenme Planları
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Özellikler Bölümü */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { emoji: "💪", title: "Kişisel Antrenör", text: "Hedeflerine uygun, uzmanlar tarafından hazırlanmış programlar." },
            { emoji: "🥗", title: "Akıllı Beslenme", text: "Makrolarını takip et, vücuduna ihtiyacı olan yakıtı ver." },
            { emoji: "📊", title: "Gelişim Takibi", text: "Her antrenmanı kaydet, istatistiklerinle farkı gör." }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -15 }}
              className="bg-white dark:bg-gray-800 p-12 rounded-[2.5rem] shadow-xl border-b-8 border-transparent hover:border-emerald-500 transition-all duration-500 text-center"
            >
              <div className="text-6xl mb-8">{feature.emoji}</div>
              <h3 className="text-2xl font-black text-gray-800 dark:text-white mb-4">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* İstatistikler */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16 bg-emerald-500 p-12 rounded-[3rem] shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10 text-[15rem] font-black rotate-12 pointer-events-none uppercase">GOAT</div>
          <motion.div 
            whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 h-96 rounded-[2rem] overflow-hidden shadow-lg z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800&q=80" 
              alt="Community" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="w-full md:w-1/2 space-y-8 text-white z-10">
            <h2 className="text-5xl font-black leading-tight">
              Sadece Bir Uygulama Değil, <span className="text-gray-900">Bir Yaşam Tarzı.</span>
            </h2>
            <p className="text-emerald-50 text-xl leading-relaxed">
              Binlerce sporcu Life Fit ile her gün kendi sınırlarını aşıyor. Topluluğumuza katıl ve değişimi başlat.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-5xl font-black">10K+</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Aktif Üye</p>
              </div>
              <div>
                <p className="text-5xl font-black">500+</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Egzersiz</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Başarı Hikayeleri */}
      <section className="container mx-auto px-4 py-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-800 dark:text-white uppercase tracking-tighter">Global Başarı Hikayeleri</h2>
          <div className="w-20 h-2 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium">Dünyanın dört bir yanındaki sporcularımızın yorumları</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { 
              name: "Marcus R.", 
              comment: "I've been training for years, but the discipline here is on another level. Incredible!", 
              role: "Manchester, UK",
              avatar: "M" 
            },
            { 
              name: "Ricardo G.", 
              comment: "A mentalidade vencedora deste programa mudou a minha vida. Espetacular!", 
              role: "Madrid, Spain",
              avatar: "R" 
            },
            { 
              name: "Abdullah K.", 
              comment: "The most professional fitness platform I've ever used. 10/10 recommended.", 
              role: "Riyadh, Saudi Arabia",
              avatar: "A" 
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-gray-50 dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 relative shadow-sm"
            >
              <div className="text-emerald-500 text-5xl mb-4 opacity-30 absolute top-6 right-8">”</div>
              <p className="text-lg text-gray-700 dark:text-gray-300 font-medium mb-8 leading-relaxed">
                {item.comment}
              </p>
              <div className="flex items-center gap-4 border-t border-gray-200 dark:border-gray-800 pt-6">
                <div className="w-12 h-12 bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-black shadow-lg">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="font-black text-gray-800 dark:text-white">{item.name}</h4>
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-[0.2em]">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="container mx-auto px-4 pb-20">
        <div className="bg-gray-900 rounded-[3rem] p-12 md:p-24 text-center space-y-12 relative overflow-hidden shadow-2xl">
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>

          <div className="relative z-10">
            <motion.h2 
              whileInView={{ y: [20, 0], opacity: [0, 1] }}
              className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter"
            >
              Cebindeki <span className="text-emerald-500">Kişisel Antrenör</span>
            </motion.h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto mt-8 font-medium">
              Çok yakında App Store ve Google Play'de. Haberdar olmak için topluluğumuza katıl.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-16">
              
              {/* Apple Store */}
              <div className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 cursor-not-allowed transition-all opacity-40 grayscale">
                <svg className="w-10 h-10 fill-white" viewBox="0 0 384 512">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 21.8-88.5 21.8-11.4 0-51.1-22.2-84.6-21-43 1.2-83.2 24.3-105 61.8-43.8 75.6-11.2 188.4 31.6 248.8 21 29.4 45.8 62.1 77.1 61.1 30.6-1.1 42.5-19.8 80.2-19.8 37.8 0 48.7 19.8 81 18.7 33.1-1.1 55.4-29.4 76.2-60.1 24.1-34.9 33.9-68.7 34.2-70.6-.7-.3-65.7-25.2-65.9-100.2zM285.2 81c17.5-21.6 29.4-51.3 26.2-81-26.4 1.1-58.4 17.6-77.4 39.8-17.1 19.8-32.1 50.1-28.1 78.8 29.3 2.2 59.8-16 79.3-37.6z"/>
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Soon on</p>
                  <p className="text-xl text-white font-black">App Store</p>
                </div>
              </div>

              {/* Google Play */}
              <div className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 cursor-not-allowed transition-all opacity-40 grayscale">
                <svg className="w-10 h-10 fill-white" viewBox="0 0 512 512">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-10.3 18-28.5-1.2-40.8zM325.3 277.7l60.1 60.1L104.6 499l220.7-221.3z"/>
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Soon on</p>
                  <p className="text-xl text-white font-black">Play Store</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;