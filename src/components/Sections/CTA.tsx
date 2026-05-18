import { motion } from 'framer-motion';
import { CTABackground } from '../SectionBackgrounds';

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};
export function CTA() {
  return (
    <section id="cta" className="py-16 sm:py-10 scroll-reveal relative">
      <CTABackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          variants={stagger}>
          <motion.h2
            variants={fadeUp}
            className="leading-tight">
            <span className="items-center justify-center font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
              BẠN KHÔNG CẦN PHẢI SẴN SÀNG HOÀN HẢO
            </span>
            <br />
            <br />
            <span className="text-gold font-barlow font-bold
                text-2xl sm:text-4xl lg:text-5xl
                uppercase
                mt-2
                text-gold
                leading-[1.3]
                pb-3
                pt-3">
              CHỈ CẦN MỘT HƯỚNG ĐI ĐÚNG
            </span>
          </motion.h2>
          {/* CTA Card */}
          <motion.div
            variants={fadeUp}
            className="mt-10 max-w-2xl mx-auto rounded-2xl px-8 py-10 sm:px-12 sm:py-12 text-center"
            style={{
              background: 'linear-gradient(180deg, #111d36 0%, #0d1528 100%)',
              border: '1.5px solid rgba(30, 50, 88, 0.8)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 30px rgba(0,0,0,0.4)',
            }}
          >
            <p className="font-medium font-montserrat text-lg sm:text-md lg:text-md leading-relaxed">
              <span className="text-gray-light font-bold italic">Người hướng dẫn đã có – </span>
              <span className="text-gold font-bold italic">Mọi thứ đã sẵn sàng</span>
            </p>

            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="
                mt-6 inline-flex items-center justify-center
                w-full sm:w-auto
                bg-gold-light/80 hover:bg-gold
                text-white font-black
                text-xl sm:text-2xl lg:text-3xl
                uppercase tracking-wide
                px-10 sm:px-16 py-4 sm:py-5
                rounded-full
                transition-colors
                shadow-lg shadow-gold/25
                cta-shine
              "
            >
              BẮT ĐẦU NGAY HÔM NAY
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>);

}