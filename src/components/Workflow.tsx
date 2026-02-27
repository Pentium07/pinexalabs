import { motion } from 'framer-motion';
import { Zap, Shield, Heart, TrendingUp, Users, GraduationCap, CheckCircle } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Swift Process',
    desc: 'We make everything easy – from onboarding to project hand-off. You are never left behind.',
    color: 'bg-primary-green',
  },
  {
    icon: Shield,
    title: 'Our Expertise',
    desc: 'Top experience creating websites for businesses, schools, and government projects in Nigeria.',
    color: 'bg-accent-blue',
  },
  {
    icon: Heart,
    title: 'Commitment',
    desc: 'Your success is our success. We are committed to your needs every step of the way.',
    color: 'bg-accent-pink',
  },
  {
    icon: TrendingUp,
    title: 'Marketing Strategy',
    desc: 'We provide strategies that work for your business type and target audience.',
    color: 'bg-accent-yellow',
  },
  {
    icon: Users,
    title: '50+ Businesses Helped',
    desc: 'From entrepreneurs to small companies, we have built 50+ websites.',
    color: 'bg-primary-green',
  },
  {
    icon: GraduationCap,
    title: '20+ School Websites',
    desc: 'Portals with data management, registration, and results systems.',
    color: 'bg-accent-blue',
  },
  {
    icon: TrendingUp,
    title: '3X Growth Guaranteed',
    desc: 'Websites built to help you grow your audience, sales, or engagement.',
    color: 'bg-accent-pink',
  },
  {
    icon: CheckCircle,
    title: 'Expert Team',
    desc: 'Skilled professionals dedicated to high-quality results for your organization.',
    color: 'bg-accent-yellow',
  },
];

const Workflow = () => {
  return (
    <section className="section-padding bg-neutral-black text-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-green font-bold text-sm tracking-widest uppercase mb-4 block"
          >
            Why Choose Us?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight"
          >
            A Professional Partner <br/><span className="text-primary-green">Committed to Your Growth</span>
          </motion.h2>
          <p className="text-xl text-white/50 font-light">
            We deliver results that work for Nigerians, businesses, and government projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2 group"
            >
              <div className={`${reason.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <reason.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{reason.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm font-light">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
