import { Facebook, Music2, Mail, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer
      className="py-10 border-t border-gold/20 scroll-reveal"
      style={{
        background: 'linear-gradient(180deg, #0c1528 0%, #091020 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">

          {/* ── Column 1: Thông tin liên hệ ── */}
          <div>
            <h4 className="font-barlow font-bold text-xl text-gold uppercase tracking-wider mb-4">
              Thông tin liên hệ
            </h4>
            <ul className="space-y-2 font-montserrat text-gray-400 text-xs leading-relaxed">
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>
                  Địa chỉ: Số 247 Nguyễn Văn Lượng, Phường Gò Vấp, TP. Hồ Chí
                  Minh
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>Email: cskh@sieumua247.com</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>Số điện thoại: 0396886633</span>
              </li>
            </ul>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/50 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/50 transition-colors"
                aria-label="TikTok"
              >
                <Music2 size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/50 transition-colors"
                aria-label="Email"
              >
                <Mail size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/50 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={14} />
              </a>
            </div>
          </div>

          {/* ── Column 2: Hỗ trợ khách hàng ── */}
          <div>
            <h4 className="font-barlow font-bold text-gold text-xl uppercase tracking-wider mb-4">
              Hỗ trợ khách hàng
            </h4>
            <ul className="space-y-2 font-montserrat text-gray-400 text-xs leading-relaxed">
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>Hướng dẫn đăng ký trả góp</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>Hướng dẫn thanh toán</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>Hướng dẫn đổi điểm mua sắm</span>
              </li>
            </ul>
          </div>

          {/* ── Column 3: Chính sách ── */}
          <div>
            <h4 className="font-barlow font-bold text-gold text-xl uppercase tracking-wider mb-4">
              Chính sách
            </h4>
            <ul className="space-y-2 font-montserrat text-gray-400 text-xs leading-relaxed">
              <li className="flex gap-2">
                <span className="text-gold">•</span>
                <span>Điều khoản chung</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold ">•</span>
                <span>Chính sách bảo mật thông tin</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold ">•</span>
                <span>Chính sách đổi trả</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold ">•</span>
                <span>Chính sách kiểm hàng</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold ">•</span>
                <span>Chính sách vận chuyển</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold ">•</span>
                <span>Quyền kiểm soát thông tin cá nhân</span>
              </li>
            </ul>
          </div>

          {/* ── Column 4: Logo ── */}
          <div className="flex flex-col items-center lg:items-end justify-center">
            <img
              src="/logowhite.png"
              alt="Univision Global"
              className="h-30 sm:h-30 object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}