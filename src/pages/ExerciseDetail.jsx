import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ExerciseDetail = ({ completeWorkout }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const exerciseData = {
    "1": { 
      title: "Şınav (Push-up)", 
      category: "Göğüs",
      video: "https://www.youtube.com/embed/IODxDxX7oi4", 
      desc: "Göğüs, omuz and arka kol kaslarını çalıştıran temel bir harekettir. Vücudunuzun düz bir hat üzerinde olmasına dikkat edin." 
    },
    "2": { 
      title: "Squat", 
      category: "Bacak",
      video: "https://www.youtube.com/embed/aclHkVaku9U", 
      desc: "Alt vücut ve merkez bölge gücü için vazgeçilmezdir. Dizlerinizin ayak parmak uçlarınızı geçmemesine özen gösterin." 
    },
    "3": { 
      title: "Plank", 
      category: "Karın",
      video: "https://www.youtube.com/embed/pSHjTRCQxIw", 
      desc: "Karın kaslarını ve tüm vücut stabilitesini artırır. Dirsekleriniz omuz hizanızda olmalı ve kalçanızı çok yukarı kaldırmamalısınız." 
    },
    "4": { 
      title: "Barfiks (Pull-up)", 
      category: "Sırt",
      video: "https://www.youtube.com/embed/eGo4IYlbE5g", 
      desc: "Sırt ve pazı kasları için en etkili hareketlerden biridir. Tam bir hareket aralığı için kendinizi çeneniz barı geçene kadar çekin." 
    },
    "5": { 
      title: "Dumbbell Curl", 
      category: "Kol",
      video: "https://www.youtube.com/embed/ykJmrZ5v0Oo", 
      desc: "Ön kol (biceps) kaslarını izole eder. Hareketi yaparken dirseklerinizi vücudunuza sabitleyin ve sallanmamaya çalışın." 
    },
    "6": { 
      title: "Koşu Bandı", 
      category: "Kardiyo",
      video: "https://www.youtube.com/embed/L8Il66aqTpo", 
      desc: "Kardiyovasküler dayanıklılığı artırır ve yağ yakımını hızlandırır. Temponuzu kademeli olarak artırarak başlayın." 
    }
  };

  const exercise = exerciseData[id];

  if (!exercise) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-500 italic">Egzersiz detayı bulunamadı...</h2>
        <button onClick={() => navigate('/exercises')} className="text-emerald-500 font-bold underline font-black">Listeye Geri Dön</button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-4xl mx-auto space-y-8 py-10 px-4"
    >
      <button 
        onClick={() => navigate(-1)} 
        className="group text-emerald-500 font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:gap-4 transition-all"
      >
        <span>←</span> Geri Dön
      </button>
      
      <div className="space-y-2">
        <p className="text-emerald-500 font-black uppercase tracking-[0.3em] text-[10px]">Elite Training</p>
        <h1 className="text-4xl md:text-6xl font-black text-gray-800 dark:text-white leading-tight">
          {exercise.title}
        </h1>
      </div>
      
      <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-gray-100 dark:border-gray-800 relative group">
        <iframe 
          className="w-full h-full" 
          src={exercise.video} 
          title={exercise.title}
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>

      <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
        <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-6 flex items-center gap-3 uppercase tracking-tighter">
          <span className="text-emerald-500">#</span> Antrenman Notu
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed italic font-medium">
          {exercise.desc}
        </p>
      </div>

      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => completeWorkout(exercise)}
        className="w-full py-8 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-[2.5rem] shadow-2xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-4 text-xl uppercase tracking-widest"
      >
        <span className="text-3xl">🏆</span>
        Antrenmanı Tamamla ve Kaydet
      </motion.button>
    </motion.div>
  );
};

export default ExerciseDetail;