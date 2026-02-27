
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';

const posts = [
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    title: '5 Ways a Modern Website Can Double Your Sales',
    desc: 'Discover the key features your website needs to turn visitors into paying customers.',
    category: 'Website Tips',
    date: 'Oct 12, 2025',
    author: 'Admin',
  },
  {
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
    title: 'The Ultimate Guide to Local SEO for Small Businesses',
    desc: 'How to make sure your business shows up when local customers search on Google.',
    category: 'SEO Tips',
    date: 'Oct 08, 2025',
    author: 'Admin',
  },
  {
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    title: 'Why Slow Loading Websites are Killing Your Business',
    desc: 'Learn why speed is the most important factor for your online success and how to fix it.',
    category: 'Marketing Tips',
    date: 'Sep 25, 2025',
    author: 'Admin',
  },
];

const Blog = () => {
  return (
    <section className="section-padding bg-gray-50/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-green font-bold text-sm tracking-widest uppercase mb-4 block"
            >
              Latest Insights
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-black mb-6 leading-tight">
              Free Tips to <span className="text-primary-green">Grow Your Business</span>
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <button className="btn-primary flex items-center gap-2">
              View All Posts <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-primary-green text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                   <Tag size={12} /> {post.category}
                </div>
              </div>
              
              <div className="p-8">
                 <div className="flex gap-6 mb-4 text-xs font-bold text-neutral-black/40 uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Calendar size={14} className="text-primary-green" /> {post.date}</span>
                    <span className="flex items-center gap-2"><User size={14} className="text-primary-green" /> {post.author}</span>
                 </div>
                 <h3 className="text-2xl font-bold text-neutral-black mb-4 group-hover:text-primary-green transition-colors leading-tight">
                    {post.title}
                 </h3>
                 <p className="text-neutral-black/60 mb-6 line-clamp-2">
                    {post.desc}
                 </p>
                 <button className="text-primary-green font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    Read More <ArrowRight size={18} />
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
