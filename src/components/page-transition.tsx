'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useSettings } from '@/context/settings-provider';
import { Logo } from './logo';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { settings, isReady } = useSettings();

  if (!isReady || !settings.enablePageTransitions) {
    return <>{children}</>;
  }

  const variants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.4,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const overlayVariants = {
    initial: {
        height: '100vh'
    },
    animate: {
        height: 0,
        transition: {
            duration: 1,
            ease: [0.83, 0, 0.17, 1],
        }
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname}>
        {children}

        {/* This is the exit overlay */}
        <motion.div
            className="fixed inset-0 bg-background z-[100] flex items-center justify-center"
            initial={{ height: 0 }}
            exit={{ height: '100vh', transition: { duration: 1, ease: [0.83, 0, 0.17, 1] } }}
        >
             <motion.div
                exit={{ opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.4 } }}
                initial={{ opacity: 0, scale: 0.8 }}
             >
                <div className="w-32 h-32">
                    <Logo />
                </div>
            </motion.div>
        </motion.div>
        
        {/* This is the enter overlay */}
        <motion.div
            className="fixed inset-0 bg-background z-[100] flex items-center justify-center"
            variants={overlayVariants}
            initial="initial"
            animate="animate"
        >
             <motion.div
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 0, scale: 0.8, transition: { duration: 0.5, delay: 0.4 } }}
             >
                <div className="w-32 h-32">
                    <Logo />
                </div>
            </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
