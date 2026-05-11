import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CustomLogo = () => (
  <svg width="45" height="45" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
    <path d="M50 5L92 26V74L50 95L8 74V26L50 5Z" fill="#10B981" />
    <path 
      d="M45 25L35 55H50L45 75L65 45H50L55 25H45Z" 
      fill="white" 
      className="animate-pulse" 
    />
  </svg>
);

const Header = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Egzersizler', path: '/exercises' },
    { name: 'Beslenme', path: '/nutrition' },
    { name: 'Profilim', path: '/dashboard' },
  ];

  const userData = {
    firstName: "Cristiano",
    lastName: "Ronaldo",
    flagUrl: "https://flagcdn.com/w40/pt.png",
    imageUrl: "https://imageio.forbes.com/specials-images/imageserve/645ea1c4fce09061884bd21c/0x0.jpg?format=jpg&crop=2774,2772,x925,y0,safe&height=416&width=416&fit=bounds"
  };

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800"
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between relative">
        
        <div className="flex-1 flex items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <CustomLogo />
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-tighter text-emerald-500 group-hover:text-emerald-600 transition-colors">
                Life<span className="text-gray-800 dark:text-white">Fit</span>
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-500">Elite Performance</span>
            </div>
          </Link>
        </div>

        <nav className="absolute left-1/2 transform -translate-x-1/2 hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={index}
                to={link.path}
                className={`relative font-bold transition-colors duration-300 py-2 group ${
                  isActive ? 'text-emerald-500' : 'text-gray-600 dark:text-gray-300 hover:text-emerald-500'
                }`}
              >
                {link.name}
                <motion.div 
                  className={`absolute bottom-0 left-0 h-1 bg-emerald-500 rounded-full ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  } transition-all duration-300`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex-1 flex items-center justify-end gap-3 md:gap-4">
          <Link to="/dashboard">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800/50 pl-1 pr-1 md:pl-2 md:pr-4 py-1 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="h-9 w-9 md:h-10 md:w-10 rounded-full border-2 border-emerald-500 overflow-hidden shadow-inner flex-shrink-0">
                <img src={userData.imageUrl} alt="User Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="hidden md:flex flex-col leading-none">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-sm font-black text-gray-800 dark:text-white">
                    {userData.firstName} {userData.lastName}
                  </span>
                  <img src={userData.flagUrl} alt="Country Flag" className="w-4 h-2.5 object-cover rounded-[1px]" />
                </div>
                <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Profesyonel Futbolcu</span>
              </div>
            </motion.div>
          </Link>

          <button onClick={toggleTheme} className="text-xl p-2 bg-gray-100 dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <span className="block dark:hidden">🌞</span>
            <span className="hidden dark:block">🌙</span>
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden p-2 text-3xl text-gray-700 dark:text-gray-200 z-50 relative"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm lg:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-80 max-w-[85vw] bg-white dark:bg-gray-950 z-50 p-6 flex flex-col gap-8 shadow-2xl lg:hidden border-l border-gray-200 dark:border-gray-800 pt-24"
            >
              <h2 className="text-xl font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest px-4">Menu</h2>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, index) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link 
                      key={index}
                      to={link.path}
                      className={`text-2xl font-black rounded-2xl px-5 py-4 transition-all ${
                        isActive 
                          ? 'bg-emerald-500 text-white shadow-lg' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/5 hover:text-emerald-500'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;