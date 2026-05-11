import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-12">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-md">
            <Link to="/" className="text-3xl font-black tracking-tighter text-emerald-500">
              Life<span className="text-gray-800 dark:text-white">Fit</span>
            </Link>
            <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium leading-relaxed italic">
              "Mükemmeliyet bir eylem değil, bir alışkanlıktır." Sınırlarını aşman için her zaman yanındayız.
            </p>
          </div>

          <div className="flex flex-wrap gap-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 text-xl shadow-inner">
                📧
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">E-posta</p>
                <a href="mailto:lifefit.official@gmail.com" className="text-sm font-bold text-gray-800 dark:text-white hover:text-emerald-500 transition-colors">
                  lifefit.official@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 text-xl shadow-inner">
                📞
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Bizi Arayın</p>
                <a href="tel:+902125550707" className="text-sm font-bold text-gray-800 dark:text-white hover:text-emerald-500 transition-colors">
                  +90 (212) 555 07 07
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <Link to="/" className="hover:text-emerald-500 transition-colors">Ana Sayfa</Link>
            <Link to="/exercises" className="hover:text-emerald-500 transition-colors">Egzersizler</Link>
            <Link to="/nutrition" className="hover:text-emerald-500 transition-colors">Beslenme</Link>
            <Link to="/dashboard" className="hover:text-emerald-500 transition-colors">Profil</Link>
          </nav>

          <div className="flex items-center gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            <p>© 2026 LIFE FIT. TÜM HAKLARI SAKLIDIR.</p>
            <div className="hidden sm:flex gap-4">
              <span className="hover:text-emerald-500 cursor-pointer">Gizlilik</span>
              <span className="hover:text-emerald-500 cursor-pointer">Koşullar</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;