import { motion } from 'framer-motion';
import { Briefcase, ShoppingCart, GraduationCap, Building2, TrendingUp, Palette } from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'Business Websites',
    desc: 'Showcase your company, attract customers, and grow your brand online.',
    color: 'bg-primary-green',
    bg: 'bg-[#E8F5E9]' // Light Green
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Stores',
    desc: 'Sell products online with secure payment options and easy management.',
    color: 'bg-accent-pink',
    bg: 'bg-[#FCE4EC]' // Light Pink
  },
  {
    icon: GraduationCap,
    title: 'School Websites',
    desc: 'Student portals, schedules, registration, and result management.',
    color: 'bg-accent-blue',
    bg: 'bg-[#E0F7FA]' // Light Blue
  },
  {
    icon: Building2,
    title: 'Govt & NGO Projects',
    desc: 'Custom websites with forms, data management, and secure access.',
    color: 'bg-accent-yellow',
    bg: 'bg-[#FFFDE7]' // Light Yellow
  },
  {
    icon: TrendingUp,
    title: 'Marketing Support',
    desc: 'SEO and growth strategies to help your website reach the right audience.',
    color: 'bg-primary-green',
    bg: 'bg-[#F1F8E9]' // Another Light Green
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    desc: 'Professional logos and branding materials that make your business stand out.',
    color: 'bg-accent-pink',
    bg: 'bg-[#F3E5F5]' // Light Purple/Pink
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      <div className="w-[90%] md:container mx-auto px-0 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-green font-black tracking-widest uppercase mb-4 block text-xs"
          >
            Our Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-neutral-black mb-6"
          >
            Solutions Tailored for <span className="text-primary-green">Success.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`${service.bg} p-10 rounded-[3rem] border border-black/5 transition-all group`}
            >
              <div className={`${service.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-black text-neutral-black mb-4">{service.title}</h3>
              <p className="text-neutral-black/60 leading-relaxed font-medium">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
