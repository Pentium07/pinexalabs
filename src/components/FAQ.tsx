import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer: 'Most small business websites are completed within 2 to 4 weeks, depending on the complexity and how quickly we receive content from you.',
  },
  {
    question: 'Do I need to pay monthly?',
    answer: 'No! Our website builds are a one-time investment. We offer optional monthly support packages, but you own your site 100%.',
  },
  {
    question: 'Will my website show on Google?',
    answer: 'Yes! Every website we build is SEO-ready and we submit it directly to Google for indexing to ensure you are visible.',
  },
  {
    question: 'Can I update it myself?',
    answer: 'Absolutely. We build on user-friendly platforms and provide a training session so you can easily update text and images yourself.',
  },
];

interface FAQItemProps {
  faq: {
    question: string;
    answer: string;
  };
  isOpen: boolean;
  toggle: () => void;
}

const FAQItem = ({ faq, isOpen, toggle }: FAQItemProps) => {
  return (
    <div className={`mb-4 transition-all duration-300 rounded-[2rem] overflow-hidden ${isOpen ? 'bg-white shadow-xl border-primary-green/20' : 'bg-gray-50 border-transparent hover:bg-gray-100'} border`}>
      <button 
        onClick={toggle}
        className="w-full py-6 px-8 flex items-center justify-between text-left focus:outline-none"
      >
        <span className={`text-lg md:text-xl font-black transition-colors ${isOpen ? 'text-primary-green' : 'text-neutral-black'}`}>
          {faq.question}
        </span>
        <div className={`p-2 rounded-full transition-all ${isOpen ? 'bg-primary-green text-white rotate-180' : 'bg-white text-neutral-black'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-8 pb-8 text-neutral-black/60 leading-relaxed font-medium">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-green font-black tracking-widest uppercase mb-4 block text-xs"
          >
            Support
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-black text-neutral-black mb-6">
            Common <span className="text-primary-green">Questions.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem 
              key={idx} 
              faq={faq} 
              isOpen={openIndex === idx} 
              toggle={() => setOpenIndex(openIndex === idx ? -1 : idx)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
