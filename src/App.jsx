import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Exercises from './pages/Exercises';
import ExerciseDetail from './pages/ExerciseDetail';
import Nutrition from './pages/Nutrition';
import Dashboard from './pages/Dashboard';

function App() {
  const [favorites, setFavorites] = useState([]);
  const [workoutHistory, setWorkoutHistory] = useState(() => {
    const saved = localStorage.getItem('lifeFit_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('lifeFit_history', JSON.stringify(workoutHistory));
  }, [workoutHistory]);

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const completeWorkout = (exercise) => {
    const newEntry = {
      id: Date.now(),
      activity: exercise.title,
      date: new Date().toLocaleDateString('tr-TR'),
      duration: "30 dk",
      kcal: Math.floor(Math.random() * (300 - 150 + 1)) + 150,
      type: exercise.category
    };
    
    setWorkoutHistory(prev => [newEntry, ...prev]);
    alert(`${exercise.title} antrenmanı başarıyla kaydedildi! 🔥`);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 flex flex-col font-sans">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/exercises" element={
              <Exercises favorites={favorites} toggleFavorite={toggleFavorite} />
            } />
            <Route path="/exercise/:id" element={
              <ExerciseDetail completeWorkout={completeWorkout} />
            } />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/dashboard" element={
              <Dashboard favorites={favorites} workoutHistory={workoutHistory} />
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;