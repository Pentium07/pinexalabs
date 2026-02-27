import { motion } from 'framer-motion';
import AboutUs from '../components/AboutUs';

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-off-white min-h-screen"
    >
      {/* Subpage Header with Background Image */}
      <div className="h-[70vh] min-h-[500px] bg-neutral-black text-white relative overflow-hidden flex items-center">
        {/* Absolute Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30" 
            alt="About Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-black to-transparent opacity-80" />
        </div>

        <div className="w-[90%] md:container mx-auto px-0 md:px-12 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-primary-green font-black tracking-widest uppercase mb-4 block text-xs">
              Helping Nigerians Succeed Online
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
              We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-green to-white">Digital Excellence.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-medium leading-relaxed">
              Discover how we help businesses, schools, and government projects succeed online with simple, fast, and mobile-friendly solutions.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="-mt-10 relative z-20">
         <AboutUs />
      </div>

      {/* Philosophy Section */}
      <section className="section-padding bg-mesh-light border-t border-black/5">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-neutral-black mb-12 leading-tight">
            Our Philosophy is Simple: <br/><span className="text-primary-green uppercase tracking-widest text-lg">We Build Solutions That Work for Nigerians.</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
             <div className="p-10 bg-white rounded-3xl shadow-sm border border-black/5">
                <p className="text-5xl font-black text-primary-green mb-2">50+</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-black/40">Businesses Helped</p>
             </div>
             <div className="p-10 bg-white rounded-3xl shadow-sm border border-black/5">
                <p className="text-5xl font-black text-accent-blue mb-2">20+</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-black/40">Portals Created</p>
             </div>
             <div className="p-10 bg-white rounded-3xl shadow-sm border border-black/5">
                <p className="text-5xl font-black text-accent-pink mb-2">3X</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-black/40">Growth Boosted</p>
             </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutPage;
