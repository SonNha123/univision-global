import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, StarIcon } from 'lucide-react';
import { TestimonialsBackground } from '../SectionBackgrounds';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  stars: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Nguyễn Thị Hằng',
    role: 'Nhân viên văn phòng',
    quote:
      'Trước đây tôi chỉ có thu nhập cố định. Nhờ hệ thống này, tôi có thêm thu nhập và quan trọng là có hướng đi rõ ràng cho tương lai.',
    stars: 5,
    avatar: 'https://img.freepik.com/hinh-chup-mien-phi/doanh-nhan-nguoi-chau-a-tu-tin-nhin-vao-may-anh_1262-1524.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Trần Văn Minh',
    role: 'Kỹ sư xây dựng',
    quote:
      'Tôi chưa từng nghĩ mình có thể kinh doanh online. Nhưng hệ thống quá đơn giản, dễ hiểu và có đội ngũ hỗ trợ tuyệt vời.',
    stars: 5,
    avatar: 'https://us.123rf.com/450wm/leungchopan/leungchopan1108/leungchopan110800362/10283053-ng%C6%B0%E1%BB%9Di-%C4%91%C3%A0n-%C3%B4ng-tr%E1%BA%BB.jpg?ver=6',
  },
  {
    name: 'Lê Thị Thảo',
    role: 'Mẹ bỉm sữa',
    quote:
      'Tôi bắt đầu chỉ để thử. Nhưng sau một thời gian, tôi có thêm thu nhập và chủ động hơn rất nhiều.',
    stars: 5,
    avatar: 'https://thethaovanhoa.mediacdn.vn/372676912336973824/2023/9/14/3674949898862485061969585893713656411279221n-16946826839061028869849.jpg',
  },
  {
    name: 'Phạm Hoàng Nam',
    role: 'Sinh viên năm cuối',
    quote:
      'Mình tham gia khi còn đi học. Giờ mình đã có thu nhập ổn định và tự tin hơn rất nhiều về tương lai.',
    stars: 5,
    avatar: 'https://cafefcdn.com/zoom/700_438/203337114487263232/2023/2/20/photo1676865598683-1676865598769311896998.png',
  },
  {
    name: 'Đỗ Minh Tuấn',
    role: 'Nhân viên kinh doanh',
    quote:
      'Hệ thống giúp tôi mở rộng mạng lưới và tăng thu nhập gấp đôi chỉ sau 3 tháng tham gia.',
    stars: 5,
    avatar: 'https://www.elle.vn/wp-content/uploads/2015/11/25/%C4%90%C3%A0n-%C3%B4ng-Vi%E1%BB%87t-Nam.jpg',
  },
  {
    name: 'Vũ Thanh Hương',
    role: 'Giáo viên mầm non',
    quote:
      'Tôi tìm được cộng đồng tuyệt vời và có thêm nguồn thu nhập mà không ảnh hưởng công việc chính.',
    stars: 5,
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4aqO40xop83Zo-_9l-paUABYKuxnVEoZ_3w&s',
  },
  {
    name: 'Ngô Quốc Bảo',
    role: 'Freelancer',
    quote:
      'Univision cho tôi sự linh hoạt mà không một công việc nào khác có được. Thu nhập tăng đều mỗi tháng.',
    stars: 5,
    avatar: 'https://cafefcdn.com/203337114487263232/2023/2/20/photo-1-1676865043145259346095.jpg',
  },
];

const GAP = 20;
const TOTAL = testimonials.length;
const CLONES = 3; // clone items on each side for seamless loop

// Build extended array:  [last CLONES] + [originals] + [first CLONES]
const extended = [
  ...testimonials.slice(-CLONES),
  ...testimonials,
  ...testimonials.slice(0, CLONES),
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const EASE = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
const DURATION = '0.5s';

export function Testimonials() {
  // visIdx is the index inside `extended` array.
  // Real card 0 starts at index CLONES in extended.
  // Start centered on real card 1 → visIdx = CLONES + 1
  const [visIdx, setVisIdx] = useState(CLONES + 1);
  const [animate, setAnimate] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(0);

  // ── Drag / Swipe state ──
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const [dragOffset, setDragOffset] = useState(0);
  const SWIPE_THRESHOLD = 50; // px needed to trigger a swipe

  // The "real" index for dot indicators
  const realIdx = ((visIdx - CLONES) % TOTAL + TOTAL) % TOTAL;

  /* Measure card width */
  useEffect(() => {
    function measure() {
      if (!containerRef.current) return;
      const w = containerRef.current.offsetWidth;
      setCardWidth((w - GAP * 2) / 3);
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  /* After seamless jump (no animation), re-enable transition on next frame */
  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
        });
      });
      return () => cancelAnimationFrame(id);
    }
  }, [animate]);

  /* When transition ends, check if we are on a clone → instant jump */
  const handleTransitionEnd = useCallback(() => {
    if (visIdx >= TOTAL + CLONES) {
      setAnimate(false);
      setVisIdx(visIdx - TOTAL);
    } else if (visIdx < CLONES) {
      setAnimate(false);
      setVisIdx(visIdx + TOTAL);
    }
  }, [visIdx]);

  const goNext = useCallback(() => {
    setVisIdx((v) => v + 1);
  }, []);

  const goPrev = useCallback(() => {
    setVisIdx((v) => v - 1);
  }, []);

  const goTo = useCallback(
    (realIndex: number) => {
      const currentReal = ((visIdx - CLONES) % TOTAL + TOTAL) % TOTAL;
      const diff = realIndex - currentReal;
      setVisIdx((v) => v + diff);
    },
    [visIdx],
  );

  /* ── Drag handlers (works for both mouse & touch) ── */
  const handleDragStart = useCallback((clientX: number) => {
    isDragging.current = true;
    dragStartX.current = clientX;
    setAnimate(false); // disable transition during drag
    setDragOffset(0);
  }, []);

  const handleDragMove = useCallback((clientX: number) => {
    if (!isDragging.current) return;
    const diff = clientX - dragStartX.current;
    setDragOffset(diff);
  }, []);

  const handleDragEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const offset = dragOffset;
    setDragOffset(0);
    setAnimate(true);

    if (Math.abs(offset) > SWIPE_THRESHOLD) {
      if (offset < 0) {
        // swiped left → go next
        setVisIdx((v) => v + 1);
      } else {
        // swiped right → go prev
        setVisIdx((v) => v - 1);
      }
    }
    // else: snap back to current (no index change, just re-enable transition)
  }, [dragOffset]);

  // Mouse events
  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      handleDragStart(e.clientX);
    },
    [handleDragStart],
  );
  const onMouseMove = useCallback(
    (e: React.MouseEvent) => handleDragMove(e.clientX),
    [handleDragMove],
  );
  const onMouseUp = useCallback(() => handleDragEnd(), [handleDragEnd]);
  const onMouseLeave = useCallback(() => {
    if (isDragging.current) handleDragEnd();
  }, [handleDragEnd]);

  // Touch events
  const onTouchStart = useCallback(
    (e: React.TouchEvent) => handleDragStart(e.touches[0].clientX),
    [handleDragStart],
  );
  const onTouchMove = useCallback(
    (e: React.TouchEvent) => handleDragMove(e.touches[0].clientX),
    [handleDragMove],
  );
  const onTouchEnd = useCallback(() => handleDragEnd(), [handleDragEnd]);

  /* TranslateX calculation – center visIdx card in viewport */
  const containerWidth = cardWidth * 3 + GAP * 2;
  const step = cardWidth + GAP;
  const translateX =
    containerWidth / 2 - (visIdx * step + cardWidth / 2) + dragOffset;

  /* Mobile translateX */
  const mobileCardW =
    typeof window !== 'undefined' ? window.innerWidth - 64 : 300;
  const mobileTranslateX = -(visIdx * (mobileCardW + GAP)) + dragOffset;

  return (
    <section id="testimonials" className="py-6 sm:py-6 scroll-reveal relative">
      <TestimonialsBackground />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="text-center"
        >
          {/* Script heading */}
          <motion.p
            variants={fadeUp}
            className="font-dancing italic text-gold text-2xl sm:text-3xl lg:text-4xl"
          >
            Cùng xem
          </motion.p>

          {/* Main title */}
          <motion.h2
            variants={fadeUp}
            className="mt-2 leading-[1.3] overflow-visible gold-border-box"
          >
            <span className="block font-barlow font-bold text-2xl sm:text-4xl lg:text-4xl uppercase text-gray-light leading-[1.5] pb-2 pt-2">
              Những người giống bạn đã bắt đầu như thế nào
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mt-1 italic text-gold text-sm sm:text-base lg:text-xl"
          >
            Họ không hoàn hảo, nhưng họ đã bắt đầu và thay đổi
          </motion.p>

          {/* ── Carousel ── */}
          <motion.div variants={fadeUp} className="relative">
            {/* Desktop arrows */}
            <button
              onClick={goPrev}
              className="hidden lg:flex absolute -left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#1e3258] bg-[#0d1a33]/80 items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 transition-colors z-10"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={goNext}
              className="hidden lg:flex absolute -right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#1e3258] bg-[#0d1a33]/80 items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 transition-colors z-10"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>

            {/* ── Desktop continuous strip with clones ── */}
            <div
              ref={containerRef}
              className="hidden md:block overflow-hidden pt-12 pb-12 select-none"
              style={{ cursor: isDragging.current ? 'grabbing' : 'grab' }}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onMouseLeave={onMouseLeave}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="flex pointer-events-none"
                style={{
                  gap: `${GAP}px`,
                  transform: `translateX(${translateX}px)`,
                  transition: animate
                    ? `transform ${DURATION} ${EASE}`
                    : 'none',
                }}
                onTransitionEnd={handleTransitionEnd}
              >
                {extended.map((t, i) => {
                  const isCenter = i === visIdx;
                  const distance = Math.abs(i - visIdx);
                  const scale = isCenter
                    ? 1.05
                    : Math.max(0.88, 1 - distance * 0.08);
                  const opacity = isCenter
                    ? 1
                    : Math.max(0.4, 1 - distance * 0.3);

                  return (
                    <div
                      key={i}
                      className="flex-shrink-0"
                      style={{
                        width: `${cardWidth}px`,
                        transform: `scale(${scale})`,
                        opacity,
                        transition: animate
                          ? `transform ${DURATION} ${EASE}, opacity ${DURATION} ease`
                          : 'none',
                        zIndex: isCenter ? 2 : 1,
                      }}
                    >
                      <div
                        className="testimonial-card card-hover-lift flex flex-col rounded-2xl relative overflow-hidden text-left h-full"
                        style={{
                          padding: isCenter ? '24px' : '20px',
                          background:
                            'linear-gradient(180deg, #111d36 0%, #0d1528 100%)',
                          border: isCenter
                            ? '1.5px solid rgba(212, 175, 55, 0.35)'
                            : '1.5px solid rgba(30, 50, 88, 0.8)',
                          boxShadow: isCenter
                            ? 'inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(212,175,55,0.1), 0 4px 20px rgba(0,0,0,0.4)'
                            : 'inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.3)',
                          transition: animate
                            ? `border ${DURATION} ease, box-shadow ${DURATION} ease, padding ${DURATION} ease`
                            : 'none',
                        }}
                      >
                        {/* Avatar + Name */}
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="rounded-full overflow-hidden border-2 flex-shrink-0 bg-[#1a2744]"
                            style={{
                              width: isCenter ? 56 : 48,
                              height: isCenter ? 56 : 48,
                              borderColor: isCenter
                                ? 'rgba(212,175,55,0.5)'
                                : 'rgba(212,175,55,0.3)',
                              transition: animate
                                ? `all ${DURATION} ease`
                                : 'none',
                            }}
                          >
                            {t.avatar ? (
                              <img
                                src={t.avatar}
                                alt={t.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gold/40 font-barlow font-bold text-lg">
                                {t.name.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div>
                            <span
                              className="font-barlow font-bold text-white block"
                              style={{
                                fontSize: isCenter ? '1.125rem' : '0.875rem',
                                transition: animate
                                  ? `font-size ${DURATION} ease`
                                  : 'none',
                              }}
                            >
                              {t.name}
                            </span>
                            <p className="font-montserrat text-gray-400 text-xs">
                              {t.role}
                            </p>
                          </div>
                        </div>

                        {/* Quote */}
                        <p
                          className="font-montserrat text-gray-300 leading-relaxed italic flex-1"
                          style={{
                            fontSize: isCenter ? '0.9375rem' : '0.8125rem',
                            transition: animate
                              ? `font-size ${DURATION} ease`
                              : 'none',
                          }}
                        >
                          &ldquo;{t.quote}&rdquo;
                        </p>

                        {/* Stars */}
                        <div className="mt-4 flex gap-0.5">
                          {Array.from({ length: t.stars }).map((_, j) => (
                            <StarIcon
                              key={j}
                              size={16}
                              className="text-gold fill-gold"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Mobile single-card strip ── */}
            <div
              className="md:hidden overflow-hidden select-none"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="flex pointer-events-none"
                style={{
                  gap: `${GAP}px`,
                  transform: `translateX(${mobileTranslateX}px)`,
                  transition: animate
                    ? `transform ${DURATION} ${EASE}`
                    : 'none',
                }}
                onTransitionEnd={handleTransitionEnd}
              >
                {extended.map((t, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0"
                    style={{ width: `${mobileCardW}px` }}
                  >
                    <div
                      className="testimonial-card flex flex-col rounded-2xl p-5 relative overflow-hidden text-left h-full"
                      style={{
                        background:
                          'linear-gradient(180deg, #111d36 0%, #0d1528 100%)',
                        border:
                          i === visIdx
                            ? '1.5px solid rgba(212, 175, 55, 0.35)'
                            : '1.5px solid rgba(30, 50, 88, 0.8)',
                        boxShadow:
                          'inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.3)',
                        opacity: i === visIdx ? 1 : 0.5,
                        transition: animate
                          ? `opacity ${DURATION} ease, border ${DURATION} ease`
                          : 'none',
                      }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30 flex-shrink-0 bg-[#1a2744]">
                          {t.avatar ? (
                            <img
                              src={t.avatar}
                              alt={t.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gold/40 font-barlow font-bold text-lg">
                              {t.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <span className="font-barlow font-bold text-white text-sm block">
                            {t.name}
                          </span>
                          <p className="font-montserrat text-gray-400 text-xs">
                            {t.role}
                          </p>
                        </div>
                      </div>
                      <p className="font-montserrat text-gray-300 text-xs sm:text-sm leading-relaxed italic flex-1">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="mt-4 flex gap-0.5">
                        {Array.from({ length: t.stars }).map((_, j) => (
                          <StarIcon
                            key={j}
                            size={16}
                            className="text-gold fill-gold"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dot indicators – mapped to real indices */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all duration-500 ${i === realIdx
                      ? 'bg-gold w-6'
                      : 'bg-gray-600 hover:bg-gray-500 w-2.5'
                    }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Mobile arrows */}
            <div className="flex md:hidden justify-center gap-4 mt-4">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-full border border-[#1e3258] bg-[#0d1a33]/80 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-full border border-[#1e3258] bg-[#0d1a33]/80 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}