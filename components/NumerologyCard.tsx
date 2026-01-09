'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface NumerologyCardProps {
  number: number;
  meaning: string;
  address: string;
  onMint?: () => void;
  isMinting?: boolean;
}

export default function NumerologyCard({
  number,
  meaning,
  address,
  onMint,
  isMinting = false,
}: NumerologyCardProps) {
  const [glowIntensity, setGlowIntensity] = useState(0.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIntensity((prev) => (prev === 0.5 ? 1 : 0.5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Generate visual pattern based on number
  const generatePattern = (num: number) => {
    const patterns = [];
    for (let i = 0; i < num % 10; i++) {
      patterns.push(
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-soul-pink"
          style={{
            left: `${20 + (i * 60) % 80}%`,
            top: `${30 + (i * 40) % 60}%`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      );
    }
    return patterns;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-md"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative overflow-hidden rounded-3xl border-4 border-white/30 bg-gradient-to-br from-soul-purple/90 via-soul-pink/80 to-soul-blue/90 p-8 shadow-2xl backdrop-blur-md"
        style={{
          boxShadow: `0 0 60px rgba(82, 39, 255, ${glowIntensity}), 
                      0 0 100px rgba(255, 159, 252, ${glowIntensity * 0.7})`,
        }}
        whileHover={{ scale: 1.02, rotateY: 5 }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20">{generatePattern(number)}</div>

        {/* Content */}
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-white/20 text-6xl font-bold text-white backdrop-blur-sm">
              {number}
            </div>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-4 text-2xl font-bold text-white text-shadow-glow md:text-3xl"
          >
            Your Soul Number
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-6 text-lg text-white/90 md:text-xl"
          >
            {meaning}
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mb-6 rounded-lg bg-black/20 p-3 font-mono text-xs text-white/70 backdrop-blur-sm"
          >
            {address.slice(0, 6)}...{address.slice(-4)}
          </motion.div>

          {onMint && (
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMint}
              disabled={isMinting}
              className="w-full rounded-full bg-gradient-to-r from-soul-purple via-soul-pink to-soul-blue px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:shadow-xl disabled:opacity-50 glow-pink"
            >
              {isMinting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                  Minting Your Soul...
                </span>
              ) : (
                '✨ Mint Your Soul NFT ✨'
              )}
            </motion.button>
          )}
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-soul-pink/30 blur-2xl"></div>
        <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-soul-blue/30 blur-3xl"></div>
      </motion.div>
    </motion.div>
  );
}

