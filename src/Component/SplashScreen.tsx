'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {FaLaptopCode , FaGithub , FaLinkedin} from 'react-icons/fa';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen = ({ onFinish }: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
    className="text-emerald-500 font-bold flex flex-col items-center space-y-10"
  >
  
    <FaLaptopCode className="text-8xl" />
    
    <h1 className="text-6xl tracking-wider">My Profile</h1>
    
    
    <ul className="flex gap-8 list-none text-5xl mt-4">
      <li className="hover:text-white transition-colors cursor-pointer">
        <FaGithub />
      </li>
      <li className="hover:text-white transition-colors cursor-pointer">
        <FaLinkedin />
      </li>
    </ul>
  </motion.div>
</div>
  );
};

export default SplashScreen;