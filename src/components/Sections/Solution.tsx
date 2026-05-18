import { useState } from 'react';
import { SolutionBackground } from '../SectionBackgrounds';
import { motion } from 'framer-motion';
import { EcosystemOrbit } from './EcosystemOrbit';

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

const scaleIn = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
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
      staggerChildren: 0.15,
    },
  },
};


export function Solution() {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [activePlanet, setActivePlanet] = useState<string | null>(null);

  return (
    <section id="solution" className="py-5 sm:py-2 overflow-visible scroll-reveal relative">
      <SolutionBackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px',
          }}
          variants={stagger}
          className="text-center"
        >
          {/* Headline */}
          <motion.h2 variants={fadeUp} className="leading-[1.3] overflow-visible">
            <span className="block flex items-center justify-center gap-2 font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
              Không chỉ là một nền tảng...
            </span>

            <span
              className="
                block
                font-barlow font-bold
                text-2xl sm:text-4xl lg:text-5xl
                uppercase
                mt-2
                text-gold
                leading-[1.3]
                pb-3
                pt-3
              "
            >
              UNIVISION GLOBAL LÀ MỘT HỆ SINH THÁI
            </span>
          </motion.h2>

          {/* Gold divider */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <div className="line-gold mt-4" />
          </motion.div>
          {/* Main Content Layout */}
          <div className="mt-5 flex flex-col gap-10 w-full max-w-6xl mx-auto">

            {/* Top Section: Video */}
            <motion.div variants={scaleIn} className="w-full mx-auto flex flex-col justify-center">
              <div className="solution-video-wrapper aspect-video bg-black/40 rounded-2xl overflow-hidden border border-blue-500/30 shadow-[0_0_30px_rgba(0,100,255,0.15)] relative w-full">
                <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/lhc-Q6S0Q18?si=mlpyW5NrMQ_f4gEg?si=yNxzRIV72LNUYR48?autoplay=1&mute=1&playsinline=1"
                    title="Univision Ecosystem"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="max-w-3xl mx-auto gold-border-box rounded-xl px-6 py-1"
            >
              <p className="font-montserrat text-gray-400 text-sm sm:text-base text-center relative z-10">
                Khám phá các hệ sinh thái của {' '}
                <span className="text-gold font-semibold">
                  Univision
                </span>
              </p>
            </motion.div>
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="w-full relative -mt-24 sm:mt-8 rounded-3xl px-4 pt-0 pb-6 sm:px-6 sm:pt-0 sm:pb-10 md:px-8 md:pt-0 md:pb-16 overflow-hidden flex flex-col items-center"
              style={{
                maskImage: 'radial-gradient(ellipse 90% 85% at center, black 50%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at center, black 50%, transparent 100%)',
              }}
            >
              {/* Ecosystem Solar System Animation */}
              <div className="relative z-20 w-full flex justify-center pt-12 pb-4 sm:pt-20 sm:pb-8">
                <EcosystemOrbit 
                  hoveredPlanet={hoveredPlanet} 
                  setHoveredPlanet={setHoveredPlanet}
                  activePlanet={activePlanet}
                  setActivePlanet={setActivePlanet}
                />
              </div>

              {/* Ecosystem Breakdown 4-Column Cards */}
              <div className="relative z-30 w-full max-w-6xl mx-auto px-4 mt-2 sm:mt-4">
                <style>{`
                  @keyframes border-glow-spin {
                    100% {
                      transform: rotate(360deg);
                    }
                  }
                  .animate-border-spin {
                    animation: border-glow-spin 4s linear infinite;
                  }
                `}</style>

              </div>
            </motion.div>
          </div>
          {/* CTA Button */}
          <div className="flex justify-center items-center mt-10">
          <motion.a
            href="#how-it-works"
            whileHover={{
              scale: 1.02,
              boxShadow: '0 0 25px rgba(247, 255, 5, 0.99)',
            }}
            whileTap={{ scale: 0.98 }}
            className="text-center font-barlow btn-gold cta-shine inline-flex items-center gap-2 font-bold text-md sm:text-xl lg:text-xl uppercase tracking-wide px-4 sm:px-6 py-2.5 rounded-full -mt-8"
          >
            Tiếp Tục Trì Hoãn Hay Hành Động Ngay
          </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
