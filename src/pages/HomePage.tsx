import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SEOGrowth from '../components/SEOGrowth';
import Workflow from '../components/Workflow';
import Testimonials from '../components/Testimonials';
import SmallBizSection from '../components/SmallBizSection';

const HomePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <SmallBizSection />
      <Workflow />
      <SEOGrowth />
      <Testimonials />
    </motion.div>
  );
};

export default HomePage;
