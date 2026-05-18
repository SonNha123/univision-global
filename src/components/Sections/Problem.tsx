import { motion } from 'framer-motion';
import { CircleCheckBig, AlertCircle } from 'lucide-react';
import { ProblemBackground } from '../SectionBackgrounds';

const painPoints = [
  {
    highlight: 'Cuộc sống chỉ đổi khi bạn đi đúng hướng...',
    sub: 'không phải cố gắng nhiều hơn mỗi ngày!',
  },
  {
    highlight: 'Người thắng cuộc không cần giỏi nhất...',
    sub: 'chỉ cần hiểu đúng cách chơi và kiên định!',
  },
  {
    highlight: 'Tương lai thuộc về chuẩn bị đúng tâm thế...',
    sub: 'không chỉ chăm chỉ mà thiếu định hướng!',
  },
];

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export function Problem() {
  return (
    <section id="problem" className="py-10 sm:py-25 scroll-reveal relative">
      <ProblemBackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px',
          }}
          variants={stagger}
        >
          {/* ── Top: Centered headline ── */}
          <motion.h2
            variants={fadeUp}
            className="text-center leading-tight"
          >
            <span className="flex items-center justify-center gap-2 font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
              <AlertCircle className="w-10 h-10 sm:w-10 sm:h-10 lg:w-15 lg:h-15 shrink-0" />
              <span>VẤN ĐỀ KHÔNG NẰM Ở NỖ LỰC...</span>
            </span>
          </motion.h2>

          {/* ── Bottom: Bordered box with 2 columns ── */}
          <div
            className="rounded-2xl overflow-hidden"
          >
            {/* Title + Gold line - full width */}
            <motion.div variants={fadeLeft} className="px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8 lg:pt-5 flex justify-center items-center flex-col ">
              <div className="w-fit">
                <h3 className="font-barlow font-bold text-2xl sm:text-4xl lg:text-5xl uppercase text-gold mb-5">
                  MÀ NẰM Ở CÁCH BẠN ĐANG ĐI
                </h3>
                {/* Gold divider */}
                <motion.div variants={fadeUp}>
                  <div className="line-gold-full mt-2 mb-0" />
                </motion.div>
              </div>
            </motion.div>

            {/* 2-column grid: Video + Bullets (aligned from gold line like Problem.tsx) */}
            <div className="grid lg:grid-cols-2 gap-0 items-stretch mt-6">

              {/* Left - Video */}
              <motion.div variants={scaleIn} className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center">
                <div className="solution-video-wrapper aspect-video bg-black/40 rounded-2xl overflow-hidden border border-blue-500/30 shadow-[0_0_30px_rgba(0,100,255,0.15)] relative w-full">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/cn0RQyOa1og?si=j8m-q-v08AOxnrPJ?si=yNxzRIV72LNUYR48?autoplay=1&mute=1&playsinline=1"
                    title="Univision Ecosystem"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="text-[12px] sm:text-[15px] lg:text-[17px] font-montserrat font-medium italic text-center leading-relaxed mt-5">
                  <span className="text-gold">Xem video dưới đây</span>
                  <span className="text-gray-light"> — bạn có thể sẽ nhận ra<br className="hidden sm:inline" /> lý do vì sao mình vẫn chưa bứt phá.</span>
                </p>
              </motion.div>

              {/* Right - Powerful Quotes (designed exactly like Problem.tsx) */}
              <motion.div variants={fadeRight} className="px-3 sm:px-8 lg:px-10 py-5 flex flex-col justify-center">
                <motion.div variants={stagger} className="space-y-0">
                  {painPoints.map((point, i) => (
                    <motion.div
                      key={i}
                      variants={scaleIn}
                      className="flex items-start"
                    >
                      <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
                        <CircleCheckBig size={22} className="text-gold" />
                      </div>
                      <div className="flex flex-col pb-5 text-left min-w-0 sm:mb-10">
                        <span className="text-gray-light text-[13px] sm:text-[18px] lg:text-[18px] pb-1 font-montserrat font-bold">
                          {point.highlight}
                        </span>
                        <span className="text-gold text-[13px] sm:text-[18px] lg:text-[18px] font-montserrat font-medium">
                          {point.sub}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
          <div className='flex justify-center items-center mt-10'>
            <motion.a
              href="#solution"
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{ scale: 0.98 }}
              className="text-center font-barlow btn-gold font-bold text-md sm:text-xl lg:text-xl uppercase tracking-wide px-4 sm:px-6 py-2.5 rounded-full"
            >
              Tiếp Tục Trì Hoãn Hay Hành Động Ngay
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}