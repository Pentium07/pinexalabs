import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const Footer = () => {
  return (
    <footer className="bg-neutral-black text-white py-16 border-t border-white/5">
      <div className="w-[90%] md:container mx-auto px-0 md:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col items-center lg:items-start">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Pinexa Labs" className="h-8 w-auto brightness-0 invert" />
              {/* <span className="text-xl font-black tracking-tight">Pinexa<span className="text-primary-green">Labs</span></span> */}
            </Link>
            <p className="text-white/30 text-xs font-black uppercase tracking-[0.3em] text-center lg:text-left">
              Digital Growth for Nigerian Organizations
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
            {[
              { name: 'Home', path: '/' },
              { name: 'About Us', path: '/about' },
              { name: 'What We Do', path: '/services' },
              { name: 'Portfolio', path: '/portfolio' },
              { name: 'Contact', path: '/contact' },
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className="text-xs font-black uppercase tracking-[0.2em] text-white/50 hover:text-primary-green transition-colors flex items-center"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-primary-green transition-all shadow-lg"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">
          <p>© 2026 Pinexa Labs. Empowering Nigerian Growth.</p>
          <div className="flex items-center gap-10">
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
