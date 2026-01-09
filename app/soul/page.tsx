'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AnimatedBackground from '@/components/AnimatedBackground';
import NumerologyCard from '@/components/NumerologyCard';

export default function SoulPage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  const [numerology, setNumerology] = useState<{
    number: number;
    meaning: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMinting, setIsMinting] = useState(false);

  useEffect(() => {
    if (!isConnected || !address) {
      router.push('/connect');
      return;
    }

    calculateNumerology();
  }, [address, isConnected, router]);

  const calculateNumerology = async () => {
    if (!address) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/numerology', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ address }),
      });

      if (!response.ok) {
        throw new Error('Failed to calculate numerology');
      }

      const data = await response.json();
      setNumerology(data);
    } catch (error) {
      console.error('Error calculating numerology:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMint = async () => {
    if (!address || !numerology) return;

    setIsMinting(true);
    try {
      // TODO: Implement actual NFT minting logic
      // This would interact with your smart contract on Base
      console.log('Minting NFT for:', address, numerology);

      // Simulate minting process
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // In production, you would:
      // 1. Switch to Base network if not already
      // 2. Call the mint function on your contract
      // 3. Wait for transaction confirmation
      // 4. Show success message

      alert('NFT minted successfully! (This is a placeholder - implement actual minting)');
    } catch (error) {
      console.error('Error minting NFT:', error);
      alert('Failed to mint NFT. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        {isLoading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="mx-auto mb-4 h-16 w-16 rounded-full border-4 border-soul-pink border-t-transparent"
            />
            <p className="mt-4 text-xl font-semibold text-white">
              Calculating your soul number...
            </p>
          </motion.div>
        ) : numerology ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8 text-center text-4xl font-bold text-white text-shadow-glow md:text-6xl"
            >
              🔮 Your Soul Has Been Revealed 🔮
            </motion.h1>

            <NumerologyCard
              number={numerology.number}
              meaning={numerology.meaning}
              address={address || ''}
              onMint={handleMint}
              isMinting={isMinting}
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-8 text-center text-white/80"
            >
              <p className="text-sm">
                Your unique soul NFT will be minted on Base network
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-white"
          >
            <p className="text-xl">Failed to calculate numerology. Please try again.</p>
            <button
              onClick={calculateNumerology}
              className="mt-4 rounded-full bg-soul-purple px-6 py-3 font-semibold text-white"
            >
              Retry
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

