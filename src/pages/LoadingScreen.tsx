import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated spinner ring */}
        <div className="relative w-14 h-14">
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              border: '3px solid rgba(212,168,67,0.15)',
              borderTopColor: '#d4a843',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          {/* Inner glow */}
          <div
            className="absolute inset-2 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(212,168,67,0.08) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Loading text */}
        <p
          className="font-montserrat text-sm tracking-wider"
          style={{ color: 'rgba(212,168,67,0.7)' }}
        >
          Đang tải...
        </p>
      </motion.div>
    </div>
  );
}
