
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, Smartphone, Gauge, Search, Globe } from 'lucide-react';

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
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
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
              className="text-primary-green font-bold text-sm tracking-widest uppercase mb-4 block"
            >
              Small Business Focus
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-black mb-8 leading-tight">
              Built For <span className="text-primary-green">Small Business Owners</span>
            </h2>
            <p className="text-xl text-neutral-black/70 mb-10 leading-relaxed">
              You don’t need to understand tech. We handle everything for you so you can focus on what you do best—running your business.
            </p>

            <div className="grid grid-cols-2 gap-y-6 gap-x-12 mb-12">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="bg-primary-green/10 p-2 rounded-full">
                    <CheckCircle size={20} className="text-primary-green" />
                  </div>
                  <span className="text-lg font-bold text-neutral-black/80">{benefit.text}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary px-10 py-4 text-lg">
              Get Your Free Consultation
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" 
                alt="Happy Business Owners" 
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-pink/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-blue/20 rounded-full blur-3xl -z-10" />
            
            <motion.div 
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 right-10 z-20 glass-morphism p-6 rounded-2xl shadow-xl border border-white/50 max-w-xs"
            >
              <div className="flex flex-col gap-4">
                <p className="font-bold text-primary-green">Our Promise</p>
                <p className="text-sm text-neutral-black/60 italic">"We treat every small business like it's our own, ensuring every pixel helps you grow."</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SmallBizSection;
