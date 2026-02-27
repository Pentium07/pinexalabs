import { motion } from 'framer-motion';
import Services from '../components/Services';
import FAQ from '../components/FAQ';

const ServicesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-off-white min-h-screen"
    >
      <div className="h-[70vh] min-h-[500px] bg-neutral-black text-white relative overflow-hidden flex items-center text-center">
        {/* Absolute Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-20" 
            alt="Services Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-black to-transparent opacity-90" />
        </div>

        <div className="w-[90%] md:container mx-auto px-0 md:px-12 relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-accent-blue font-black tracking-widest uppercase mb-4 block text-xs">
              Our Capabilities
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-primary-green">Excellence.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-medium leading-relaxed">
              We offer a comprehensive suite of digital services designed to accelerate your growth and dominate your market.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-10">
         <Services />
      </div>
      
      <div className="bg-white">
        <FAQ />
      </div>
    </motion.div>
  );
};

export default ServicesPage;
