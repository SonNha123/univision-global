import { motion } from 'framer-motion';

export function NotFoundPage() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,67,0.05) 0%, transparent 60%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center px-6 relative z-10"
      >
        {/* 404 Number */}
        <h1
          className="font-barlow font-black text-[120px] sm:text-[160px] leading-none"
          style={{
            background: 'linear-gradient(180deg, #e7aa51 0%, #ffe499 25%, #e7aa51 55%, #ac7031 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 4px 12px rgba(212,168,67,0.3))',
          }}
        >
          404
        </h1>

        {/* Message */}
        <p className="font-montserrat text-lg sm:text-xl text-gray-300 mt-4">
          Trang này không tồn tại
        </p>
        <p className="font-montserrat text-sm text-gray-500 mt-2">
          Landing page bạn tìm kiếm có thể đã bị xóa hoặc chưa được tạo.
        </p>

        {/* Back button */}
        <motion.a
          href="/"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl font-montserrat font-semibold text-sm"
          style={{
            background: 'linear-gradient(135deg, #d4a843, #f5d06f)',
            color: '#0a0e1a',
            boxShadow: '0 4px 16px rgba(212,168,67,0.3)',
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 6px 24px rgba(212,168,67,0.45)' }}
          whileTap={{ scale: 0.98 }}
        >
          ← Về trang chủ
        </motion.a>
      </motion.div>
    </div>
  );
}
