import { useState } from 'react';
import { motion } from 'framer-motion';
import { MenuIcon, XIcon } from 'lucide-react';
const navLinks = [
{
  label: 'Trang chủ',
  href: '#hero'
},
{
  label: 'Giải pháp',
  href: '#problem'
},
{
  label: 'Sản phẩm',
  href: '#solution'
},
{
  label: 'Hệ thống',
  href: '#how-it-works'
},
{
  label: 'Cộng đồng',
  href: '#testimonials'
},
{
  label: 'Về chúng tôi',
  href: '#cta'
}];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/10 backdrop-blur-md border-b border-navy-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 flex-shrink-0">
            <img src="/logoheader.png" alt="Univision Global" className="h-10 sm:h-12 object-contain" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-16">
            {navLinks.map((link) =>
            <a
              key={link.label}
              href={link.href}
              className="text-gray-300 hover:text-gold text-sm font-medium transition-colors duration-200">
              
                {link.label}
              </a>
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <motion.a
              href="#cta"
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              className="inline-block bg-gold text-navy font-bold text-sm px-5 py-2.5 rounded-md hover:bg-gold-light transition-colors cta-shine">
              
              Bắt đầu ngay
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-gray-300 hover:text-white p-2"
            aria-label="Toggle menu">
            
            {mobileOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen &&
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        className="lg:hidden border-t border-navy-border">
        
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) =>
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="block text-gray-300 hover:text-gold text-sm font-medium py-2">
            
                {link.label}
              </a>
          )}
            <a
            href="#cta"
            onClick={() => setMobileOpen(false)}
            className="block bg-gold text-navy font-bold text-sm px-5 py-3 rounded-md text-center mt-4">
            
              Bắt đầu ngay
            </a>
          </div>
        </motion.div>
      }
    </nav>);
}
