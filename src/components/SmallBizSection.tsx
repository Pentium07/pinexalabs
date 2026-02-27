import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, Smartphone, Gauge, Search, Globe, ShieldCheck } from 'lucide-react';

const benefits = [
  { icon: Zap, text: 'Easy to manage' },
  { icon: Smartphone, text: 'Mobile friendly' },
  { icon: Gauge, text: 'Fast loading' },
  { icon: Shield, text: 'Secure' },
  { icon: Search, text: 'SEO ready' },
  { icon: Globe, text: 'Designed to convert' },
];

const SmallBizSection = () => {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="w-[90%] md:container mx-auto px-0 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-green font-black text-xs tracking-widest uppercase mb-4 block"
            >
              Small Business Focus
            </motion.span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-black mb-8 leading-tight">
              Built For <span className="text-primary-green">Small Business Owners</span>
            </h2>
            <p className="text-xl text-neutral-black/70 mb-10 leading-relaxed max-w-2xl font-medium">
              You don’t need to understand tech. We handle everything for you so you can focus on what you do best—running your business.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mb-12">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="bg-primary-green/10 p-2 rounded-full">
                    <CheckCircle size={20} className="text-primary-green" />
                  </div>
                  <span className="text-lg font-bold text-neutral-black/80">{benefit.text}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary px-10 py-4 text-sm shadow-xl shadow-primary-green/20">
              Get Your Free Consultation
            </button>
          </motion.div>

          {/* Centered Transparent Card Overlay Design */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full relative group"
          >
            <div className="relative h-[450px] md:h-[550px] w-full rounded-[3rem] overflow-hidden shadow-2xl flex items-center justify-center">
              {/* Background Image */}
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" 
                alt="Happy Business Owners" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Darkening Overlay for readability */}
              <div className="absolute inset-0 bg-black/40" />
              
              {/* Centered Transparent Promise Card */}
              <div className="relative z-10 w-[85%] max-w-md">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-[2.5rem] border border-white/20 text-center shadow-2xl"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-green/80 flex items-center justify-center text-white shadow-lg mb-2">
                      <ShieldCheck size={24} />
                    </div>
                    <p className="font-black text-white uppercase tracking-[0.3em] text-[10px]">Our Promise</p>
                    <p className="text-lg md:text-xl text-white font-medium leading-relaxed italic">
                      "We treat every small business like it's our own, ensuring every pixel helps you grow and succeed."
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-green/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SmallBizSection;
