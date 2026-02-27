import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';

const testimonials = [
  {
    name: 'Olumide Adeyemi',
    role: 'Business Owner',
    quote: 'Pinexa Labs transformed our online presence. Our bookings increased by over 150% in just two months!',
    rating: 5,
  },
  {
    name: 'Folashade Balogun',
    role: 'School Administrator',
    quote: 'The school portal they built for us is incredibly easy to use. Both parents and students love the new system.',
    rating: 5,
  },
  {
    name: 'Adebayo Ogunlesi',
    role: 'Business Consultant',
    quote: 'They truly know their craft. I haven’t had a single technical issue since they took over our digital management.',
    rating: 5,
  },
  {
    name: 'Yetunde Bakare',
    role: 'Entrepreneur',
    quote: 'Our new website is fast, beautiful, and most importantly, it brings in new customers for us every single day!',
    rating: 5,
  },
  {
    name: 'Olawale Johnson',
    role: 'Professional Trainer',
    quote: 'Their work exceeded my expectations. They worked tirelessly to ensure every detail was exactly how we wanted it.',
    rating: 5,
  },
  {
    name: 'Babatunde Olatunji',
    role: 'Project Manager',
    quote: 'If you are looking for a reliable web partner in Nigeria, Pinexa Labs is definitely the agency to contact.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="section-padding bg-gray-50 overflow-hidden relative">
      <div className="w-[90%] md:container mx-auto px-0 md:px-12">
        <div className="text-center mb-12 lg:mb-20 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-neutral-black mb-4 md:mb-6"
          >
            What Our <span className="text-primary-green">Clients Say</span>
          </motion.h2>
          <p className="text-base md:text-lg text-neutral-black/60 font-medium">
            Real success stories from business owners kaakiri Nigeria.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto flex items-center min-h-[450px] sm:min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full bg-white p-8 md:p-16 rounded-[2.5rem] md:rounded-[3rem] shadow-xl border border-gray-100 relative"
            >
              <div className="absolute top-6 right-6 md:top-10 md:right-10 text-primary-green/10">
                <Quote className="w-12 h-12 md:w-20 md:h-20" />
              </div>

              <div className="flex gap-1 mb-6 md:mb-8">
                {[...Array(testimonials[index].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-accent-yellow text-accent-yellow" />
                ))}
              </div>

              <p className="text-sm md:text-3xl italic text-neutral-black/80 mb-8 md:mb-12 leading-relaxed font-medium">
                "{testimonials[index].quote}"
              </p>

              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center bg-gray-100 text-primary-green shadow-inner shrink-0">
                  <User size={24} className="md:hidden" />
                  <User size={32} className="hidden md:block" />
                </div>
                <div>
                  <h4 className="text-lg md:text-2xl font-black text-neutral-black">{testimonials[index].name}</h4>
                  <p className="text-[10px] md:text-sm font-black text-primary-green uppercase tracking-[0.2em] mt-1">
                    {testimonials[index].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-16 md:-bottom-20 left-1/2 -translate-x-1/2 flex gap-4 w-full justify-center px-6">
            <button 
              onClick={prev}
              className="p-3 md:p-4 rounded-full bg-white border border-gray-200 text-neutral-black hover:bg-primary-green hover:text-white hover:border-primary-green transition-all shadow-lg active:scale-95"
            >
              <ChevronLeft size={20} className="md:hidden" />
              <ChevronLeft size={24} className="hidden md:block" />
            </button>
            <div className="flex items-center gap-2 px-2 md:px-4">
              {testimonials.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${index === i ? 'w-6 md:w-8 bg-primary-green' : 'w-1.5 md:w-2 bg-gray-200'}`} 
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="p-3 md:p-4 rounded-full bg-white border border-gray-200 text-neutral-black hover:bg-primary-green hover:text-white hover:border-primary-green transition-all shadow-lg active:scale-95"
            >
              <ChevronRight size={20} className="md:hidden" />
              <ChevronRight size={24} className="hidden md:block" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
