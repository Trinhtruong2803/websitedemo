import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../hooks/useCart';
import { siteSettingsService, menuSettingsService, userService } from '../services/dataService';
import { MenuItem, SiteSettings, User as UserType } from '../types';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  
  const location = useLocation();
  const { getCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const updateCartCount = () => {
      const items = getCart();
      setCartCount(items.reduce((acc, item) => acc + item.quantity, 0));
    };

    const loadSettings = () => {
      const settings = menuSettingsService.getSettings();
      setMenuItems(settings.items.filter(item => item.enabled));
      setSiteSettings(siteSettingsService.getSettings());
      setCurrentUser(userService.getCurrentUser());
    };

    loadSettings();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('cart-updated', updateCartCount);
    window.addEventListener('luxehome-data-updated', loadSettings);
    window.addEventListener('luxehome-user-updated', loadSettings);
    updateCartCount();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cart-updated', updateCartCount);
      window.removeEventListener('luxehome-data-updated', loadSettings);
      window.removeEventListener('luxehome-user-updated', loadSettings);
    };
  }, []);

  if (!siteSettings) return null;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'h-20 glass-panel shadow-premium' : 'h-24 bg-transparent'}`}>
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto h-full px-10 flex items-center justify-between"
      >
        <Link to="/" className="text-2xl font-bold tracking-tighter serif flex items-center gap-2 group">
          <span className="bg-primary text-white px-2 py-1 leading-none group-hover:bg-accent transition-colors">
            {siteSettings.brandName.substring(0, 4).toUpperCase()}
          </span>
          <span className="italic">{siteSettings.brandName.substring(4)}</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {menuItems.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              className={`relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors group ${
                location.pathname === link.path ? 'text-primary' : 'text-primary/40 hover:text-primary'
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-accent transition-all duration-500 ${
                location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-neutral-800/5 rounded-full transition-colors"><Search size={18} /></button>
          <Link to="/cart" className="p-2 relative hover:bg-neutral-800/5 rounded-full transition-colors group">
            <ShoppingCart size={18} className="group-hover:scale-110 transition-transform" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  key={cartCount}
                  className="absolute top-1 right-1 bg-accent text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-lg"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <div className="h-6 w-[1px] bg-primary/10 mx-2 hidden md:block"></div>
          {currentUser ? (
            <Link 
              to="/account" 
              className="hidden md:flex items-center gap-2 px-4 py-2 hover:bg-neutral-800/5 rounded-full transition-colors text-[11px] font-bold uppercase tracking-widest text-primary"
            >
              <User size={16} />
              {currentUser.fullName}
            </Link>
          ) : (
            <Link 
              to="/login" 
              className="hidden md:block bg-primary text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95"
            >
              Đăng nhập
            </Link>
          )}
          <button className="lg:hidden p-2" onClick={() => setIsMobileMenuOpen(true)}><Menu size={20} /></button>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-base z-[60] flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-8 right-8 p-2" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            {menuItems.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-serif font-medium hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="h-[1px] w-12 bg-primary/20 my-4"></div>
            {currentUser ? (
              <Link
                to="/account"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif font-medium hover:text-accent transition-colors text-accent flex items-center gap-3"
              >
                <User size={24} />
                Tài khoản của tôi
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif font-medium hover:text-accent transition-colors text-primary"
              >
                Đăng nhập
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
