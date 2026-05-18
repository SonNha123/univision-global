import { motion } from 'framer-motion';
import { HowItWorksBackground } from '../SectionBackgrounds';
import {
  ZapIcon,
  CheckCircle2Icon,
  ShieldCheckIcon,
  BookOpenIcon,
  BrainCircuitIcon,
  UsersIcon,
  AwardIcon,
  ClipboardList,
  Play,
  GraduationCap,
  CircleCheckBig,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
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

const points = [
  {
    highlight: 'Tiền không đến từ sự cố gắng...',
    sub: 'tiền đến từ hệ thống bạn tạo ra!',
  },
  {
    highlight: 'Thịnh vượng không phải là may mắn...',
    sub: 'nó là kết quả của một hệ điều hành đúng!',
  },
  {
    highlight: 'Người nghèo tối ưu nỗ lực...',
    sub: 'người giàu tối ưu hệ điều hành!',
  },
];
/* ─── Column data ─── */
const col1Icons = [
  { icon: ZapIcon, label: 'Nhanh chóng' },
  { icon: CheckCircle2Icon, label: 'Đơn giản' },
  { icon: ShieldCheckIcon, label: 'Ai cũng\nlàm được' },
];

const tools = [
  {
    img: '/landing.png',
    name: 'Landing Page cá nhân',
    desc: 'Có sẵn trang cá nhân chuyên nghiệp giúp bạn giới thiệu và bán hàng dễ dàng.',
  },
  {
    img: '/share.png',
    name: 'Share Link',
    desc: 'Chỉ cần gửi link, mọi người có thể xem sản phẩm và đăng ký.',
  },
  {
    img: '/ai.png',
    name: 'AI Hỗ Trợ',
    desc: 'Hỗ trợ bạn tạo nội dung, hình ảnh, viết bài, trả lời khách hàng.',
  },
];

const col3Icons = [
  { icon: BookOpenIcon, label: 'Tư duy' },
  { icon: BrainCircuitIcon, label: 'Kỹ năng' },
  { icon: UsersIcon, label: 'Tài chính' },
  { icon: AwardIcon, label: 'Lãnh đạo' },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-10 sm:py-10 scroll-reveal relative">
      <HowItWorksBackground />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── HEADER ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="text-center"
        >
          <motion.h2 variants={fadeUp} className="leading-[1.3] overflow-visible">
            <span className="block font-barlow font-bold text-2xl sm:text-4xl lg:text-5xl uppercase mt-2 text-gold leading-[1.5] pb-3 pt-3">
              BẠN CÓ THỂ BẮT ĐẦU NGAY
            </span>
          </motion.h2>
          <motion.div variants={fadeUp}>
            <div className="line-gold mt-2 inline-block mx-auto" />
          </motion.div>
          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mt-4 font-medium text-xs sm:text-sm tracking-[0.2em] uppercase text-gray-light"
          >
            Xem nhanh chính sách & con đường làm việc
          </motion.p>

          {/* 2-column grid: Video + Bullets (aligned from gold line like Problem.tsx) */}
          <div className="grid lg:grid-cols-2 gap-0 items-stretch mt-6">

            {/* Left - Video */}
            <motion.div variants={scaleIn} className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center">
              <div className="solution-video-wrapper aspect-video bg-black/40 rounded-2xl overflow-hidden border border-blue-500/30 shadow-[0_0_30px_rgba(0,100,255,0.15)] relative w-full">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/ksFDM924DUs?si=GmnPvkA8yiBDYmp6?autoplay=1&mute=1&playsinline=1"
                  title="Univision Ecosystem"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>

            {/* Right - Powerful Quotes (designed exactly like Problem.tsx) */}
            <motion.div variants={fadeRight} className="px-3 sm:px-8 lg:px-10 py-5 flex flex-col justify-center">
              <motion.div variants={stagger} className="space-y-0">
                {points.map((point, i) => (
                  <motion.div
                    key={i}
                    variants={scaleIn}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
                      <CircleCheckBig size={22} className="text-gold" />
                    </div>
                    <div className="flex flex-col pb-5 text-left min-w-0">
                      <span className="text-gray-light text-[13px] sm:text-[18px] lg:text-[18px] font-montserrat font-bold">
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

          {/* Transition text */}
          <motion.div
            variants={fadeUp}
            className="mt-0 max-w-3xl mx-auto glow-border-box rounded-xl px-6 py-4"
          >
            <p className="font-montserrat text-gray-400 text-sm sm:text-base text-center relative z-10">
              Sau khi hiểu cách vận hành,{' '}
              <span className="text-gray-light font-semibold">
                bạn chỉ cần làm theo 3 bước dưới đây để bắt đầu ngay!
              </span>
            </p>
          </motion.div>
        </motion.div>

        {/* ── 3 COLUMNS ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={stagger}
          className="mt-10 grid lg:grid-cols-3 gap-6"
        >

          {/* ── Column 1: Học & Phát triển cùng UniOne ── */}
          <motion.div
            variants={fadeUp}
            className="hiw-card card-hover-lift flex flex-col rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="hiw-card-glow" />

            <div className="flex items-start gap-3 mb-3">
              <span className="text-5xl sm:text-6xl font-barlow font-black text-gold-canva leading-none select-none">
                01
              </span>
              <div>
                <h3 className="font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
                  Học & Phát triển
                </h3>
                <h3 className="font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
                  Cùng UniOne
                </h3>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 text-left mb-4">
              {[
                'Nếu bạn không đầu tư vào giáo dục đúng, cuộc đời bạn sẽ trả học phí bằng những sai lầm đắt đỏ hơn rất nhiều.',
                'Người nghèo học khi rảnh, người giàu học để đổi đời.',
                'Thu nhập không phải là phần thưởng, nó là kết quả của trình độ.'
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="text-gold font-bold mt-0.5 select-none">•</span>
                  <p className="font-montserrat text-gray-200 text-[14px] sm:text-[18px] leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* Video */}
            <div className="relative aspect-video rounded-xl overflow-hidden border border-gold/20 mb-5">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/Enudo6oQ4SI?si=Hc4P_NuphJzbJYcj?si=j8m-q-v08AOxnrPJ?si=yNxzRIV72LNUYR48?autoplay=1&mute=1&playsinline=1"
                title="Univision Ecosystem"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            {/* Icons row */}
            <div className="flex justify-around mb-6">
              {col3Icons.map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mb-2 bg-gold/5 icon-circle-anim cursor-pointer">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  <span className="font-montserrat text-gray-300 text-[11px] leading-tight">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-auto pt-2">
              <a
                href="#"
                className="hiw-cta-outline cta-shine w-full flex items-center justify-center gap-2"
              >
                <GraduationCap size={18} />
                Tham gia học viện
              </a>
            </div>
          </motion.div>

          {/* ── Column 2: Đăng ký & Bắt đầu tiêu dùng ── */}
          <motion.div
            variants={fadeUp}
            className="hiw-card card-hover-lift flex flex-col rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="hiw-card-glow" />

            {/* Step number */}
            <div className="flex items-start gap-3 mb-3">
              <span className="text-5xl sm:text-6xl font-barlow font-black text-gold-canva leading-none select-none">
                02
              </span>
              <div>
                <h3 className="font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
                  Đăng ký &
                </h3>
                <h3 className="font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
                  Bắt đầu tiêu dùng
                </h3>
              </div>
            </div>

            <p className="font-montserrat text-gray-100 font-medium text-[14px] sm:text-[16px] leading-relaxed">
              Tạo tài khoản – Đăng nhập – bắt đầu
            </p>
            <p className="font-montserrat text-gray-400 text-[14px] sm:text-[18px] leading-relaxed mb-4">
              mua các sản phẩm tiêu dùng quen thuộc mỗi ngày.
            </p>

            {/* Video */}
            <div className="relative aspect-video rounded-xl overflow-hidden border border-gold/20 mb-5">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/0h5ShQpqspo?si=ZR_7OZhw1dmOTikI?si=j8m-q-v08AOxnrPJ?si=yNxzRIV72LNUYR48?autoplay=1&mute=1&playsinline=1"
                title="Univision Ecosystem"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            {/* Icons row */}
            <div className="flex justify-around mb-6">
              {col1Icons.map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mb-2 bg-gold/5 icon-circle-anim cursor-pointer">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  <span className="font-montserrat text-gray-300 text-[11px] whitespace-pre-line leading-tight">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-auto pt-2">
              <a
                href="#"
                className="hiw-cta-outline cta-shine w-full flex items-center justify-center gap-2 text-center"
              >
                <ClipboardList size={18} />
                TẠO TÀI KHOẢN NGAY
              </a>
            </div>
          </motion.div>

          {/* ── Column 3: Sử dụng công cụ hỗ trợ ── */}
          <motion.div
            variants={fadeUp}
            className="hiw-card card-hover-lift flex flex-col rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="hiw-card-glow" />

            <div className="flex items-start gap-3 mb-3">
              <span className="text-5xl sm:text-6xl font-barlow font-black text-gold-canva leading-none select-none">
                03
              </span>
              <div>
                <h3 className="font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
                  Sử dụng
                </h3>
                <h3 className="font-barlow font-bold text-gray-light text-xl sm:text-3xl uppercase tracking-wide leading-tight">
                  Công cụ hỗ trợ
                </h3>
              </div>
            </div>

            <p className="font-montserrat text-gray-100 font-bold text-[14px] sm:text-[16px] leading-relaxed mb">
              Hệ thống cung cấp sẵn công cụ
            </p>
            <p className="font-montserrat text-gray-400 text-[14px] sm:text-[18px] leading-relaxed mb-4">
              để bạn chia sẻ kết nối và phát triển cộng đồng – 24/7
            </p>

            {/* Tools list */}
            <div className="space-y-3 mb-6">
              {tools.map((tool, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl border border-[#1e3258] hover:border-[#3a5a8a] transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #0d1a33 0%, #132244 50%, #0f1d38 100%)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 16px rgba(0,0,0,0.3), 0 0 8px rgba(30,50,88,0.2)',
                  }}
                >
                  <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={tool.img} alt={tool.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="font-barlow font-bold text-gray-light text-sm block">
                      {tool.name}
                    </span>
                    <p className="font-montserrat text-gray-500 text-[12px] leading-relaxed mt-0.5">
                      {tool.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-auto pt-2">
              <a
                href="#"
                className="hiw-cta-outline cta-shine w-full flex items-center justify-center gap-2"
              >
                <Play size={18} className="fill-current" />
                XEM CÔNG CỤ
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}