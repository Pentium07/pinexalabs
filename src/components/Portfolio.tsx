import { motion } from 'framer-motion';
import { ShoppingBag, Home, Hotel, CheckCircle, ArrowRight } from 'lucide-react';
import project1 from '../assets/images/project1.png';
import project2 from '../assets/images/project2.png';
import project3 from '../assets/images/project3.png';

const projects = [
  {
    image: project1,
    title: 'Beebams Bakery',
    category: 'E-commerce & Retail',
    desc: 'Beebams Bakery is a premier digital storefront designed to bring the joy of fresh baking to the Nigerian market. We engineered a robust e-commerce platform that handles high-volume daily orders with automated inventory tracking and a seamless checkout process.',
    improvements: '150% Increase in online orders',
    icon: ShoppingBag,
    url: 'https://beebams-bakery.vercel.app/'
  },
  {
    image: project2,
    title: 'Pineleaf Estates',
    category: 'Real Estate Platform',
    desc: 'For Pineleaf Estates, we created a sophisticated real estate portal that redefines luxury property browsing. The platform features high-definition virtual tours, interactive maps, and a dynamic lead generation system that connects buyers with agents instantly.',
    improvements: 'Improved lead generation by 80%',
    icon: Home,
    url: 'https://www.pineleafestates.com/'
  },
  {
    image: project3,
    title: 'Pacinn Hotel',
    category: 'Hospitality & Booking',
    desc: 'Pacinn Hotel required a world-class booking engine that simplifies the guest experience while providing powerful management tools for staff. We delivered a bespoke hospitality solution that integrates real-time room availability, secure payment processing, and an elegant presentation of their luxury suites.',
    improvements: 'Seamless automated booking system',
    icon: Hotel,
    url: 'https://pacinnhotel.com/'
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-green font-black tracking-widest uppercase mb-4 block text-xs"
          >
            Selected Works
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-neutral-black mb-6"
          >
            Delivering Digital <span className="text-primary-green">Impact.</span>
          </motion.h2>
        </div>

        <div className="space-y-32">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
            >
              {/* Image Column - 50% width */}
              <div className="w-full lg:w-1/2">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-black/5 bg-gray-50">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-auto object-contain hover:scale-105 transition-transform duration-700 block"
                    />
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-lg lg:hidden">
                      <project.icon size={24} className="text-primary-green" />
                    </div>
                  </div>
                </a>
              </div>

              {/* Text Column - 50% width */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary-green/10 flex items-center justify-center text-primary-green">
                    <project.icon size={24} />
                  </div>
                  <span className="text-sm font-black uppercase tracking-widest text-primary-green">{project.category}</span>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-black text-neutral-black mb-8 leading-tight">
                  {project.title}
                </h3>
                
                <p className="text-lg md:text-xl text-neutral-black/70 leading-relaxed font-medium mb-10 max-w-3xl">
                  {project.desc}
                </p>

                <div className="mb-10">
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-primary-green font-black uppercase tracking-widest text-sm hover:gap-3 transition-all underline underline-offset-8"
                  >
                    Visit Website <ArrowRight size={18} />
                  </a>
                </div>
                
                <div className="flex flex-wrap items-center gap-8 border-t border-gray-100 pt-10">
                   <div className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-primary-green" />
                      <span className="text-sm font-black uppercase tracking-widest text-neutral-black/40">Results Achieved:</span>
                      <span className="text-lg font-black text-primary-green">{project.improvements}</span>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
