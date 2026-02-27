import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'What We Do', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';
  const hasBg = !isHomePage || scrolled;
  const isDarkText = hasBg;

  // Animation variants
  const menuVariants = {
    closed: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { y: 20, opacity: 0 },
    open: { y: 0, opacity: 1 }
  };

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 flex items-center ${
      hasBg 
        ? 'bg-white h-20 shadow-lg border-b border-black/5' 
        : 'bg-transparent h-24'
    }`}>
      <div className="w-[90%] md:container mx-auto px-0 md:px-12 flex justify-between items-center h-full relative">
        {/* Logo - Always visible and at the highest z-index */}
        <Link to="/" className="flex items-center gap-3 z-[120] relative">
          <img 
            src={logo} 
            alt="Pinexa Labs" 
            className={`h-9 w-auto transition-all duration-300 ${!isDarkText || (isOpen) ? 'brightness-0 invert' : ''}`} 
          />
          {/* <span className={`text-xl font-black tracking-tight transition-colors ${!isDarkText || (isOpen) ? 'text-white' : 'text-neutral-black'}`}>
            Pinexa<span className="text-primary-green">Labs</span>
          </span> */}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 h-full">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-sm font-bold tracking-wide transition-colors relative flex items-center h-full ${
                  !isDarkText ? 'text-white/80 hover:text-white' : 'text-neutral-black/70 hover:text-neutral-black'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-[25%] left-0 right-0 h-[3px] bg-primary-green rounded-full"
                  />
                )}
              </Link>
            );
          })}
          <Link to="/contact" className="bg-primary-green text-white px-8 py-3 rounded-full font-black text-sm transition-all hover:bg-dark-green hover:shadow-lg active:scale-95">
            Let's Talk
          </Link>
        </div>

        {/* Mobile Toggle - Always on top */}
        <div className="md:hidden z-[120]">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`p-3 rounded-full transition-all duration-300 ${isOpen ? 'text-white bg-white/10' : (!isDarkText ? 'text-white bg-white/10' : 'text-neutral-black bg-black/5')}`}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-neutral-black z-[110] md:hidden flex flex-col justify-center items-center"
          >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
               <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-green/30 rounded-full blur-[120px]" />
               <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-blue/20 rounded-full blur-[120px]" />
            </div>

            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center gap-6 w-full px-6 text-center z-10"
            >
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={itemVariants}>
                  <Link 
                    to={link.path} 
                    onClick={() => setIsOpen(false)}
                    className={`text-4xl sm:text-5xl font-black tracking-tighter hover:text-primary-green transition-colors ${location.pathname === link.path ? 'text-primary-green' : 'text-white'}`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div variants={itemVariants} className="mt-8 pt-8 border-t border-white/10 w-full max-w-[200px]">
                 <Link 
                    to="/contact" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 text-primary-green font-black uppercase tracking-[0.2em] text-sm group"
                  >
                    Let's Talk <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                 </Link>
              </motion.div>

              {/* Socials at the bottom of the menu */}
              <motion.div variants={itemVariants} className="flex gap-6 mt-12">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-primary-green hover:border-primary-green transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
