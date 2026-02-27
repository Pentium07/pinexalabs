import { motion } from 'framer-motion';
import { Target, Users, Award, ShieldCheck, Globe, Zap } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="w-[90%] md:container mx-auto px-0 md:px-12">
        {/* Top Section: Visual Storytelling */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            {/* Multi-layered Image Gallery */}
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Creative Team" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative md:absolute mt-[-30px] md:mt-0 mx-auto md:mx-0 -bottom-0 md:-bottom-10 md:right-0 lg:-right-10 z-20 glass-morphism-light p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-white/50 max-w-[260px] md:max-w-xs"
            >
              <ShieldCheck size={32} className="text-primary-green mb-3 md:mb-4 md:scale-125 origin-left" />
              <p className="text-lg md:text-xl font-black text-neutral-black leading-tight mb-2">
                Your Trust, Our Priority.
              </p>
              <p className="text-xs md:text-sm text-neutral-black/60 font-bold uppercase tracking-wider leading-relaxed">
                We treat every project like our own, ensuring your success at every step.
              </p>
            </motion.div>

            {/* Background Blob Decor */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary-green/5 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 bg-primary-green/10 px-4 py-2 rounded-full mb-6">
              <span className="text-[10px] font-black text-primary-green uppercase tracking-widest">About Our Agency</span>
            </div>
            <h2 className="text-4xl  font-black text-neutral-black mb-8 leading-[1.1]">
              Elevating Nigerian Brands to <span className="text-primary-green">Global Standards.</span>
            </h2>
            <p className="text-xl text-neutral-black/70 mb-10 leading-relaxed font-medium">
              We are a dedicated team of digital experts committed to helping Nigerian businesses, schools, and government projects thrive in the modern era. We combine local expertise with world-class design.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green">
                        <Zap size={16} />
                     </div>
                     <span className="font-black text-neutral-black uppercase tracking-widest text-xs">Fast Delivery</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green">
                        <Globe size={16} />
                     </div>
                     <span className="font-black text-neutral-black uppercase tracking-widest text-xs">Global Reach</span>
                  </div>
               </div>
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green">
                        <Users size={16} />
                     </div>
                     <span className="font-black text-neutral-black uppercase tracking-widest text-xs">Expert Team</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green">
                        <Award size={16} />
                     </div>
                     <span className="font-black text-neutral-black uppercase tracking-widest text-xs">Certified Results</span>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: Core Focus Grid */}
        <div className="grid md:grid-cols-3 gap-8">
           {[
             { 
               title: 'Businesses', 
               desc: 'We help entrepreneurs and companies attract more customers and increase sales through high-converting web experiences.',
               icon: Zap,
               color: 'bg-primary-green'
             },
             { 
               title: 'Schools', 
               desc: 'Specialized portals for results, registration, and student management designed for Nigerian educational institutions.',
               icon: Globe,
               color: 'bg-accent-blue'
             },
             { 
               title: 'Government', 
               desc: 'Secure, reliable digital solutions for NGO and government projects that serve the public efficiently.',
               icon: Target,
               color: 'bg-accent-pink'
             }
           ].map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-10 rounded-[3rem] bg-gray-50 border border-black/5 group hover:bg-neutral-black hover:text-white transition-all duration-500"
             >
                <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                   <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{item.title}</h3>
                <p className="font-medium opacity-60 leading-relaxed">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
