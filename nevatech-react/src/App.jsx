import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BecomeMaster from './pages/BecomeMaster';
import MasterDashboard from './pages/MasterDashboard';
import FAQ from './pages/FAQ';
import AboutPage from './pages/AboutPage';
import './styles/globals.css';

const App = () => {
  return (
    <motion.div 
      className="app"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/become-master" element={<BecomeMaster />} />
          <Route path="/master-dashboard" element={<MasterDashboard />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </main>
      <Footer />
    </motion.div>
  );
};

export default App;