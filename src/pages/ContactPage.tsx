import { motion } from 'framer-motion';
import Contact from '../components/Contact';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen"
    >
      <div className="h-[70vh] min-h-[500px] bg-neutral-black text-white relative overflow-hidden flex items-center text-center">
        {/* Absolute Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-25" 
            alt="Contact Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-black to-transparent opacity-90" />
        </div>

        <div className="w-[90%] md:container mx-auto px-0 md:px-12 relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-primary-green font-black tracking-widest uppercase mb-4 block text-xs">
              Let's Connect
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
              Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-green to-white">Journey.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-medium leading-relaxed">
              Whether you have a clear vision or just a spark of an idea, we're here to help you turn it into reality.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="-mt-10 relative z-20">
         <Contact />
      </div>
    </motion.div>
  );
};

export default ContactPage;
