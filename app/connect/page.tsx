'use client';

import { useState, useEffect } from 'react';
import { useAccount, useChainId } from 'wagmi';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AnimatedBackground from '@/components/AnimatedBackground';
import WalletConnectButton from '@/components/WalletConnectButton';

const CHAINS = [
  { name: 'Ethereum', id: 1, emoji: '⛓️' },
  { name: 'Base', id: 8453, emoji: '🔵' },
  { name: 'Polygon', id: 137, emoji: '🟣' },
  { name: 'Arbitrum', id: 42161, emoji: '🔷' },
  { name: 'Optimism', id: 10, emoji: '🔴' },
  { name: 'BSC', id: 56, emoji: '🟡' },
  { name: 'Avalanche', id: 43114, emoji: '❄️' },
  { name: 'zkSync', id: 324, emoji: '⚡' },
  { name: 'Fantom', id: 250, emoji: '👻' },
  { name: 'Somnia', id: 1946, emoji: '🌙' },
];

export default function ConnectPage() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scannedChains, setScannedChains] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (isConnected && address) {
      startScanning();
    }
  }, [isConnected, address]);

  const startScanning = async () => {
    setIsScanning(true);
    setScanProgress(0);
    setScannedChains(new Set());

    // Simulate scanning across chains
    for (let i = 0; i < CHAINS.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setScanProgress(((i + 1) / CHAINS.length) * 100);
      setScannedChains(new Set(CHAINS.slice(0, i + 1).map((c) => c.id)));

      // Simulate API calls to scan each chain
      // In production, you would make actual RPC calls here
    }

    setIsScanning(false);
    // Navigate to soul page after scanning
    setTimeout(() => {
      router.push('/soul');
    }, 1000);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl text-center"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6 text-5xl font-bold text-white text-shadow-glow md:text-7xl"
          >
            🔮 Connect Your Soul
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-8 text-xl text-white/90 md:text-2xl"
          >
            Connect your wallet to discover your crypto numerology
          </motion.p>

          <div className="mb-12">
            <WalletConnectButton />
          </div>

          {isConnected && address && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8"
            >
              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-md">
                <h3 className="mb-4 text-xl font-bold text-white">
                  {isScanning ? '🔍 Scanning Your Wallet...' : '✅ Wallet Connected'}
                </h3>

                {isScanning && (
                  <div className="mb-6">
                    <div className="mb-2 flex items-center justify-between text-sm text-white/80">
                      <span>Progress</span>
                      <span>{Math.round(scanProgress)}%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-black/20">
                      <motion.div
                        className="h-full bg-gradient-to-r from-soul-purple via-soul-pink to-soul-blue"
                        initial={{ width: 0 }}
                        animate={{ width: `${scanProgress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                  {CHAINS.map((chain) => {
                    const isScanned = scannedChains.has(chain.id);
                    return (
                      <motion.div
                        key={chain.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                          opacity: isScanned ? 1 : 0.5,
                          scale: isScanned ? 1 : 0.9,
                        }}
                        className={`rounded-lg border-2 p-3 text-center transition-all ${
                          isScanned
                            ? 'border-soul-pink bg-soul-pink/20 glow-pink'
                            : 'border-white/20 bg-white/5'
                        }`}
                      >
                        <div className="mb-1 text-2xl">{chain.emoji}</div>
                        <div className="text-xs font-semibold text-white">
                          {chain.name}
                        </div>
                        {isScanned && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="mt-1 text-green-400"
                          >
                            ✓
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {!isScanning && scannedChains.size === CHAINS.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center text-white"
                  >
                    <p className="text-lg font-semibold">
                      ✨ Scan Complete! Discovering your soul...
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

