import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Send, Globe, Zap, ShieldCheck } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2">
             <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-green font-black tracking-widest uppercase mb-4 block text-xs"
            >
              Get In Touch
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-neutral-black mb-8 leading-tight">
              Ready to <span className="text-primary-green">Grow?</span> <br className="hidden md:block" /> Let's Build Together.
            </h2>
            <p className="text-xl text-neutral-black/60 mb-12 font-medium leading-relaxed max-w-xl">
              Have questions or want to start your project? Let's chat. We're here to help you every step of the way—from the first consultation to your final launch.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-12">
               {[
                 { icon: Mail, label: 'Email', value: 'hello@pinexalabs.com', color: 'bg-primary-green' },
                 { icon: Phone, label: 'Phone', value: '+234 000 000 000', color: 'bg-accent-blue' },
                 { icon: MessageCircle, label: 'WhatsApp', value: '+234 000 000 000', color: 'bg-[#25D366]' },
                 { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria', color: 'bg-accent-pink' },
               ].map((contact, idx) => (
                 <a key={idx} href={contact.label === 'WhatsApp' ? "https://wa.me/2348123378919?text=Hello%2C%20I%20would%20like%20to%20make%20an%20inquiry%20about%20your%20website%20development%20services." : "#"} target={contact.label === 'WhatsApp' ? "_blank" : "_self"} rel="noopener noreferrer" className="flex gap-4 items-center group cursor-pointer">
                    <div className={`${contact.color}/10 w-12 h-12 rounded-xl flex items-center justify-center ${contact.color.replace('bg-', 'text-')} shrink-0 group-hover:scale-110 transition-transform`}>
                       <contact.icon size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-neutral-black/40 uppercase tracking-widest mb-1">{contact.label}</p>
                       <p className="text-sm font-black text-neutral-black">{contact.value}</p>
                    </div>
                 </a>
               ))}
            </div>
            
            <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-black/5">
               <h4 className="text-lg font-black text-neutral-black mb-4 flex items-center gap-2">
                 <ShieldCheck size={20} className="text-primary-green" /> Our Commitment
               </h4>
               <p className="text-sm text-neutral-black/50 font-medium leading-relaxed">
                 We respond to all inquiries within 24 hours. Your data is secure, and we never share your information with third parties.
               </p>
            </div>
          </div>

          <div className="lg:w-1/2">
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-white p-8 md:p-12 rounded-[3rem] border border-black/5 shadow-2xl shadow-black/5"
             >
                <form action="https://formspree.io/f/mdalbqgk" method="POST" className="space-y-6">
                   <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-neutral-black/40 uppercase tracking-widest ml-4">Full Name</label>
                         <input name="name" type="text" placeholder="John Doe" required className="w-full px-8 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:border-primary-green focus:bg-white transition-all font-medium" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-neutral-black/40 uppercase tracking-widest ml-4">Email Address</label>
                         <input name="email" type="email" placeholder="john@example.com" required className="w-full px-8 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:border-primary-green focus:bg-white transition-all font-medium" />
                      </div>
                   </div>
                   
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-neutral-black/40 uppercase tracking-widest ml-4">Subject</label>
                      <select name="subject" className="w-full px-8 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:border-primary-green focus:bg-white transition-all font-medium appearance-none">
                         <option>General Inquiry</option>
                         <option>Business Website</option>
                         <option>School Portal</option>
                         <option>E-commerce Store</option>
                         <option>Government/NGO Project</option>
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-neutral-black/40 uppercase tracking-widest ml-4">Message</label>
                      <textarea name="message" rows={5} placeholder="Tell us about your project or inquiry..." required className="w-full px-8 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:border-primary-green focus:bg-white transition-all font-medium resize-none"></textarea>
                   </div>
                   
                   <button type="submit" className="bg-primary-green text-white w-full py-5 rounded-2xl font-black text-base flex items-center justify-center gap-3 hover:bg-dark-green transition-all shadow-xl shadow-primary-green/20 active:scale-95">
                      Send Message <Send size={20} />
                   </button>
                   
                   <div className="flex items-center justify-center gap-4 py-4">
                      <div className="h-px bg-gray-100 flex-1" />
                      <p className="text-[10px] font-black text-neutral-black/20 uppercase tracking-[0.3em]">Quick Response</p>
                      <div className="h-px bg-gray-100 flex-1" />
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-black/5">
                         <Globe size={16} className="text-primary-green" />
                         <span className="text-[10px] font-black uppercase tracking-widest">Global Standards</span>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-black/5">
                         <Zap size={16} className="text-primary-green" />
                         <span className="text-[10px] font-black uppercase tracking-widest">Swift Delivery</span>
                      </div>
                   </div>
                </form>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
