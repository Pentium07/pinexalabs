import { motion } from 'framer-motion';
import { Search, TrendingUp, BarChart, Settings } from 'lucide-react';

const SEOGrowth = () => {
  return (
    <section className="section-padding bg-neutral-black text-white relative overflow-hidden">
      {/* Abstract Background Decor */}
      <div className="absolute top-0 right-0 -z-0 w-96 h-96 bg-primary-green/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-0 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl" />
      
      <div className="w-[90%] md:container mx-auto px-0 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
             <div className="relative p-6 md:p-10 bg-white/5 border border-white/10 rounded-[2.5rem] md:rounded-3xl backdrop-blur-sm shadow-2xl">
                <div className="flex items-center justify-between mb-8 md:mb-10">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-red-500 rounded-full" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-yellow-500 rounded-full" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-green-500 rounded-full" />
                  </div>
                  <div className="text-[10px] md:text-xs font-black text-white/30 uppercase tracking-[0.2em]">Growth Analytics</div>
                </div>
                
                <div className="flex items-end gap-1.5 md:gap-2 h-32 md:h-48 mb-8 md:mb-10 px-2">
                   {[40, 60, 45, 80, 55, 90, 70, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 1 }}
                        className="flex-1 bg-primary-green rounded-t-lg relative group"
                      >
                         <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-1 rounded text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity">
                            +{h}%
                         </div>
                      </motion.div>
                   ))}
                </div>
                
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                   <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[9px] md:text-xs text-white/40 mb-1 font-black uppercase tracking-widest">Keywords</p>
                      <p className="text-lg md:text-xl font-black">+250</p>
                   </div>
                   <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[9px] md:text-xs text-white/40 mb-1 font-black uppercase tracking-widest">Traffic</p>
                      <p className="text-lg md:text-xl font-black">+1.2k</p>
                   </div>
                   <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[9px] md:text-xs text-white/40 mb-1 font-black uppercase tracking-widest">Sales</p>
                      <p className="text-lg md:text-xl font-black">+85%</p>
                   </div>
                </div>
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-green font-bold text-sm tracking-widest uppercase mb-4 block"
            >
              SEO & Growth
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Websites That Help You Get <span className="text-primary-green">Found on Google</span>
            </h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              We don't just build sites; we optimize them for growth. Every project includes comprehensive SEO setup to ensure you rank higher and attract more customers.
            </p>

            <div className="space-y-6 mb-12">
               {[
                 { icon: Search, title: 'SEO Optimization', desc: 'Strategic keyword placement and meta tags.' },
                 { icon: TrendingUp, title: 'Fast Performance', desc: 'Google loves fast sites, and so do your customers.' },
                 { icon: Settings, title: 'Google Indexing', desc: 'We submit your site directly to Google for fast results.' },
                 { icon: BarChart, title: 'Analytics Setup', desc: 'Track every visitor and understand your growth.' },
               ].map((item, idx) => (
                 <div key={idx} className="flex gap-6 group">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-primary-green transition-colors">
                       <item.icon size={24} className="text-primary-green group-hover:text-white" />
                    </div>
                    <div>
                       <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                       <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>

            <button className="btn-primary border-none text-lg px-10 py-4">
               Start Your Growth Journey
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SEOGrowth;
