import { Phone, TrendingUp, Users, MonitorSmartphone, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

/* ─── Types ─── */
export interface HeroModel {
  /** Person name displayed on the name card */
  name: string;
  /** Title/subtitle on the name card */
  title: string;
  /** Person image URL */
  personImage: string;
  /** Quote text */
  quote: string;
  /** Highlight text inside quote */
  quoteHighlight: string;
  /** Features list */
  features: { icon: LucideIcon; title: string; highlight: string }[];
  /** CTA section */
  cta: {
    motivationLine1: string;
    motivationLine2: string;
    hotlineLabel: string;
    hotlineNumber: string;
    qrLabel: string;
    qrSubtext: string;
    qrUrl: string;
  };
}

/* ─── Default marketing model ─── */
export const marketingModel: HeroModel = {
  name: 'Mrs. Nguyễn Vân Linh',
  title: 'Đại diện phát triển thị trường UNIVISION',
  personImage: '/banner/women.png',
  quote:
    'Tôi từng có một công việc ổn định nhưng thu nhập bấp bênh, cuộc sống thiếu thốn và không có định hướng rõ ràng. Sau khi biết đến',
  quoteHighlight: 'Univision Global',
  features: [
    { icon: TrendingUp, title: 'Tự do thời gian', highlight: 'thu nhập từ 20 triệu/tháng' },
    { icon: Users, title: 'Đào tạo bài bản', highlight: 'phát triển mỗi ngày' },
    { icon: MonitorSmartphone, title: 'Dùng công nghệ', highlight: 'kinh doanh online hiệu quả' },
  ],
  cta: {
    motivationLine1: '"Hành trình phía trước,',
    motivationLine2: 'tôi đồng hành cùng bạn"',
    hotlineLabel: 'HOTLINE',
    hotlineNumber: '0901.234.567',
    qrLabel: 'QUÉT MÃ QR NGAY',
    qrSubtext: 'Kết nối để được tư vấn\nvà hỗ trợ nhanh nhất!',
    qrUrl: 'https://univision-global.onrender.com',
  },
};

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/* ─── HeroView: Pure Presentation Component ─── */
export function HeroView({ model }: { model: HeroModel }) {
  const GOLD = '#d4a843';
  const GOLD_LIGHT = '#f5d06f';

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '720px' }}
    >
      <motion.div
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pt-24 sm:pb-14"
      >
        <div className="flex flex-col lg:flex-row items-end lg:items-stretch gap-6 lg:gap-10">
          {/* ═══ LEFT: Person + Namecard ═══ */}
          <motion.div
            variants={fadeLeft}
            custom={0.1}
            className="relative w-full lg:w-[36%] flex flex-col items-center justify-end self-end"
          >
            {/* Decorative gold glow behind person */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-[65%] pointer-events-none z-0"
              style={{
                background:
                  'radial-gradient(ellipse at center bottom, rgba(212,168,67,0.12) 0%, rgba(212,168,67,0.04) 40%, transparent 70%)',
              }}
            />

            {/* Gold circle frame behind person */}
            <motion.img
              src="/banner/circle.png"
              alt=""
              aria-hidden="true"
              className="absolute pointer-events-none z-[0]"
              style={{
                width: '500px',
                height: '500px',
                bottom: '-10px',
                left: '50%',
                marginLeft: '-250px',
                filter: 'drop-shadow(0 0 24px rgba(212,168,67,0.25))',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: [0, 360],
              }}
              transition={{
                opacity: { duration: 0.8, delay: 0.2 },
                scale: { duration: 0.8, delay: 0.2 },
                rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
              }}
            />

            {/* Person image */}
            <img
              src={model.personImage}
              alt={model.name}
              className="relative z-[1] w-auto max-h-[380px] sm:max-h-[440px] lg:max-h-[500px] object-contain object-bottom"
              style={{
                filter: 'drop-shadow(0 8px 30px rgba(0,0,0,0.5)) drop-shadow(0 0 60px rgba(212,168,67,0.08))',
              }}
            />

            {/* Name card */}
            <motion.div
              variants={fadeUp}
              custom={0.5}
              className="relative z-[2] -mt-2 rounded-xl px-8 py-5 text-center w-fit"
              style={{
                background: 'linear-gradient(135deg, rgba(10,14,26,0.92) 0%, rgba(17,24,39,0.88) 100%)',
                backdropFilter: 'blur(12px)',
                border: `1px solid rgba(212,168,67,0.35)`,
                boxShadow: '0 4px 24px rgba(0,0,0,0.5), 0 0 20px rgba(212,168,67,0.08), inset 0 1px 0 rgba(212,168,67,0.1)',
              }}
            >
              <p className="font-montserrat text-[10px] sm:text-xs font-medium text-gray-100 tracking-wider uppercase">
                {model.title}
              </p>
              <p
                className="font-bold text-2xl sm:text-[28px] mt-2"
                style={{
                  color: GOLD_LIGHT,
                  textShadow: `0 0 12px rgba(245,208,111,0.3)`,
                }}
              >
                {model.name}
              </p>
            </motion.div>
          </motion.div>

          {/* ═══ RIGHT: Content ═══ */}
          <div className="w-full lg:w-[64%] flex flex-col justify-center text-center lg:text-left lg:pl-2 py-2">
            {/* ── Headline ── */}
            <div>
              <div className="flex items-baseline gap-x-2 sm:gap-x-3 justify-center lg:justify-start pb-4 whitespace-nowrap flex-nowrap">
                <motion.span
                  variants={fadeRight}
                  custom={0.1}
                  className="font-dancing script text-2xl sm:text-4xl lg:text-[52px] xl:text-[60px] text-gray-200"
                >
                  Cùng
                </motion.span>

                <motion.h1
                  variants={fadeRight}
                  custom={0.2}
                  className="font-barlow font-black uppercase text-[28px] sm:text-[46px] lg:text-[68px] xl:text-[60px] leading-[1.05] hero-gold-text"
                  style={{
                    background: 'linear-gradient(180deg, #e7aa51 0%, #ffe499 25%, #e7aa51 55%, #ac7031 100%)',
                    backgroundSize: '100% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    letterSpacing: '2px',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
                  }}
                >
                  UNIVISION GLOBAL
                </motion.h1>
              </div>

              {/* Gold divider */}
              <motion.div
                variants={scaleIn}
                custom={0.3}
                className="mt-2 mx-auto line-gold"
                style={{ width: '280px' }}
              />

              {/* Subtitle */}
              <motion.p
                variants={fadeUp}
                custom={0.35}
                className="text-gray-light font-barlow font-bold uppercase text-base sm:text-lg lg:text-4xl mt-3"
              >
                KIẾN TẠO CUỘC SỐNG THỊNH VƯỢNG TOÀN DIỆN
              </motion.p>
            </div>

            {/* ── Quote box or Video ── */}
            {(() => {
              const isYoutubeUrl = (text: string) => /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/.test(text);
              const extractYouTubeId = (url: string) => {
                const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
                const match = url.match(regExp);
                return (match && match[2].length === 11) ? match[2] : null;
              };

              if (isYoutubeUrl(model.quote)) {
                const videoId = extractYouTubeId(model.quote);
                return (
                  <motion.div
                    variants={fadeUp}
                    custom={0.45}
                    className="relative mt-5 w-full rounded-xl overflow-hidden shadow-2xl mx-auto lg:mx-0 max-w-xl z-10"
                    style={{
                      border: `1px solid rgba(212,168,67,0.35)`,
                      boxShadow: '0 4px 24px rgba(0,0,0,0.5), 0 0 20px rgba(212,168,67,0.15)',
                    }}
                  >
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                      <iframe 
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                        src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      />
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  variants={fadeUp}
                  custom={0.45}
                  className="relative mt-5 pl-6 pb-4 rounded-xl max-w-xl lg:max-w-none mx-auto lg:mx-0"
                  style={{
                    backdropFilter: 'blur(5px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    padding: '8px 8px 16px 24px',
                  }}
                >
                  <div
                    className="absolute left-0 top-4 bottom-0 pointer-events-none"
                    style={{
                      width: '100%',
                      borderLeft: `1.5px solid rgba(212,168,67,0.5)`,
                      borderBottom: `1.5px solid rgba(212,168,67,0.5)`,
                      borderBottomLeftRadius: '12px',
                    }}
                  />
                  <div
                    className="absolute top-4 left-0 pointer-events-none"
                    style={{ width: '24px', height: '0', borderTop: `1.5px solid rgba(212,168,67,0.5)` }}
                  />
                  <span
                    className="absolute select-none pointer-events-none font-serif"
                    style={{
                      top: '-6px', left: '28px', fontSize: '42px', lineHeight: 1,
                      background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 100%)`,
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}
                  >
                    &#x201C;
                  </span>
                  <span
                    className="absolute select-none pointer-events-none font-serif"
                    style={{
                      bottom: '4px', right: '1px', fontSize: '42px', lineHeight: 1,
                      background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 100%)`,
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}
                  >
                    &#x201D;
                  </span>
                  <div className="relative z-[1] pt-6 pr-8 pb-2 text-left">
                    <p
                      className="text-[13px] sm:text-[16px] lg:text-[19px] font-montserrat font-medium italic"
                      style={{ color: 'rgba(220,220,230,0.9)', lineHeight: '1.8' }}
                    >
                      &ldquo;{model.quote}{' '}
                      <span
                        className="font-semibold not-italic"
                        style={{ color: GOLD_LIGHT, textShadow: `0 0 8px rgba(245,208,111,0.25)` }}
                      >
                        &ldquo; {model.quoteHighlight} &rdquo;
                      </span>
                      , tôi đã thay đổi tư duy, có thêm thu nhập, và quan trọng hơn – tôi
                      đang xây dựng một cộng đồng tuyệt vời mỗi ngày.&rdquo;
                    </p>
                  </div>
                </motion.div>
              );
            })()}

            {/* Features */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-2.5 xl:gap-4 w-full max-w-xl lg:max-w-none mx-auto lg:mx-0">
              {model.features.map((feat, index) => {
                const IconComponent = feat.icon;
                return (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    custom={0.55 + index * 0.1}
                    whileHover={{
                      y: -6,
                      borderColor: '#ffe499',
                      boxShadow: '0 12px 28px rgba(0,0,0,0.5), 0 0 20px rgba(212,168,67,0.25)',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex flex-row items-center gap-3 sm:gap-4 lg:gap-2.5 xl:gap-4 px-4 py-4 lg:px-3 lg:py-3.5 xl:px-4 xl:py-4 rounded-[20px] cursor-pointer group"
                    style={{
                      background: 'linear-gradient(135deg, #040d1a 0%, #06152b 100%)',
                      border: `1.5px solid ${GOLD}`,
                      boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
                    }}
                  >
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 lg:w-10 xl:w-12 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-[#d4a843] relative overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-[#ffe499]"
                      style={{ background: 'rgba(212, 168, 67, 0.05)', boxShadow: `0 0 10px rgba(212,168,67,0.06)` }}
                    >
                      <IconComponent
                        className="w-6 h-6 sm:w-6 sm:h-6 lg:w-5 lg:h-5 xl:w-[22px] xl:h-[22px] transition-transform duration-300 group-hover:rotate-6"
                        style={{ color: GOLD, filter: 'drop-shadow(0 0 2px rgba(212,168,67,0.4))' }}
                      />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <h4
                        className="font-montserrat font-bold text-[15px] leading-tight whitespace-nowrap"
                        style={{ color: GOLD, textShadow: '0 0 4px rgba(212,168,67,0.15)' }}
                      >
                        {feat.title}
                      </h4>
                      <p className="font-montserrat font-medium text-gray-200 text-[14px] sm:text-[14px] lg:text-[11px] xl:text-[11px] mt-1 leading-snug whitespace-nowrap">
                        {feat.highlight}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <motion.div variants={fadeUp} custom={0.85} className="mt-5 space-y-3">
              <div className="text-center flex flex-wrap items-center justify-center gap-1">
                <p className="font-montserrat text-xs sm:text-sm italic text-gray-100">
                  {model.cta.motivationLine1}
                </p>
                <p className="font-montserrat font-bold text-sm italic lg:text-m" style={{ color: '#f0c452' }}>
                  {model.cta.motivationLine2}
                </p>
              </div>
              <div
                className="flex items-center justify-center gap-0 rounded-2xl overflow-hidden w-fit mx-auto"
                style={{
                  background: 'linear-gradient(135deg, #0e1a33 0%, #0b1528 100%)',
                  border: '1.5px solid rgba(212,168,67,0.5)',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.4), 0 0 16px rgba(212,168,67,0.06)',
                }}
              >
                {/* Hotline */}
                <div className="flex items-center gap-3 px-5 py-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #f5d06f, #d4a843)',
                      boxShadow: '0 0 14px rgba(212,168,67,0.35)',
                    }}
                  >
                    <Phone size={20} className="text-navy" />
                  </div>
                  <div>
                    <p className="font-barlow font-black text-xs sm:text-sm uppercase tracking-wider" style={{ color: '#f0c452' }}>
                      {model.cta.hotlineLabel}
                    </p>
                    <p className="font-barlow font-bold text-base sm:text-lg text-gray-200">
                      {model.cta.hotlineNumber}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div
                  className="self-stretch"
                  style={{
                    width: '1.5px',
                    background: 'linear-gradient(to bottom, transparent, rgba(212,168,67,0.5) 20%, rgba(212,168,67,0.5) 80%, transparent)',
                  }}
                />

                {/* QR */}
                <div className="flex items-center gap-3 px-5 py-3">
                  <div className="text-left">
                    <p
                      className="font-barlow font-black text-sm sm:text-base uppercase"
                      style={{ color: '#f0c452', textShadow: '0 0 8px rgba(245,208,111,0.2)', letterSpacing: '0.5px' }}
                    >
                      {model.cta.qrLabel}
                    </p>
                    <p className="font-montserrat text-[10px] font-low sm:text-xs italic leading-tight mt-0.5 text-gray-200">
                      {model.cta.qrSubtext.split('\n').map((line, i) => (
                        <span key={i}>{line}{i === 0 && <br />}</span>
                      ))}
                    </p>
                  </div>
                  <div
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0"
                    style={{ border: '1px solid rgba(227, 212, 73, 0.35)', boxShadow: '0 0 10px rgba(171, 171, 171, 0.1)' }}
                  >
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(model.cta.qrUrl)}&bgcolor=white&color=black`}
                      alt="QR Code"
                      className="w-full h-full object-cover"
                      style={{ padding: '4px' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
