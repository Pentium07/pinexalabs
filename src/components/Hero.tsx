import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[600px] w-full flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000" 
          alt="Professional Team" 
          className="w-full h-full object-cover object-center opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0A0A0A] lg:via-[#0A0A0A]/80 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
      </div>

      <div className="w-[90%] md:container mx-auto px-0 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto lg:mx-0 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-[1.15] mb-6 tracking-tight"
          >
            We Build Websites That <br className="hidden lg:block"/>
            <span className="text-primary-green">Grow Your Business.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm md:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed font-medium"
          >
            Get a professional website that helps your business, school, or organization reach more people, sell more, and work smarter. Fast, easy, and made for Nigerians.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link to="/contact" className="bg-primary-green text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all hover:bg-dark-green hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-xl shadow-primary-green/20">
              Get Started Now <ArrowRight size={18} />
            </Link>
            <Link to="/portfolio" className="bg-white/10 backdrop-blur-md text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all hover:bg-white/20 hover:-translate-y-0.5 flex items-center justify-center border border-white/10">
              See Our Work
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
