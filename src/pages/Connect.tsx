import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Mail, Linkedin, Youtube, Facebook, MessageSquare, Instagram } from "lucide-react";

export default function Connect() {
  const socialLinks = [
    { name: "Email", icon: Mail, value: "admissions@eaxion.com", url: "mailto:admissions@eaxion.com", color: "text-blue-400" },
    { name: "LinkedIn", icon: Linkedin, value: "linkedin.com/in/arvindaxion", url: "https://www.linkedin.com/in/arvindaxion", color: "text-blue-600" },
    { name: "Instagram", icon: Instagram, value: "@arvind_axion", url: "https://www.instagram.com/arvind_axion/", color: "text-pink-500" },
    { name: "YouTube", icon: Youtube, value: "youtube.com/@arvindandswamy", url: "https://youtube.com/@arvindandswamy", color: "text-red-600" },
    { name: "Facebook", icon: Facebook, value: "facebook.com/arvindaxion", url: "https://www.facebook.com/profile.php?id=100068014312188", color: "text-blue-800" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />
      <main className="flex-grow pt-28 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-6 relative z-10">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8 }}
               className="lg:col-span-5"
             >
                <h1 className="text-4xl md:text-6xl font-black mb-6 leading-none">JOIN OUR <br /><span className="text-gradient">ECOSYSTEM</span></h1>
                
                <div className="space-y-3 mb-10">
                   {socialLinks.map((social, idx) => (
                     <a 
                       key={social.name} 
                       href={social.url}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="group flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/20 hover:bg-primary/5 transition-all duration-500 block"
                     >
                        <div className={`p-2.5 rounded-lg bg-white/5 ${social.color}`}>
                           <social.icon className="w-5 h-5" />
                        </div>
                        <div>
                           <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{social.name}</div>
                           <div className="font-bold text-base">{social.value}</div>
                        </div>
                     </a>
                   ))}
                </div>

                <motion.a
                  href="https://wa.me/919840254792" 
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-green-600 hover:bg-green-500 text-white font-black text-lg shadow-lg transition-all"
                >
                   <MessageSquare className="w-5 h-5" />
                   CHAT WITH US NOW
                </motion.a>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8 }}
               className="lg:col-span-7"
             >
               <div className="relative h-full min-h-[500px] rounded-[2.5rem] overflow-hidden group p-6 md:p-10 flex items-center justify-center"
                    onMouseMove={(e) => {
                      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const y = e.clientY - rect.top;
                      (e.currentTarget as HTMLElement).style.setProperty('--glow-x', `${x}px`);
                      (e.currentTarget as HTMLElement).style.setProperty('--glow-y', `${y}px`);
                    }}>
                 <div 
                   className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[1500ms] rounded-[2.5rem]"
                   style={{
                     background: `radial-gradient(circle 600px at var(--glow-x, 50%) var(--glow-y, 50%), rgba(16, 185, 129, 0.15), transparent 70%)`
                   }}
                 />
                 <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem]" />
                 
                 <div className="relative z-10 text-center max-w-md">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="w-20 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20"
                    >
                      <MessageSquare className="w-10 h-10" />
                    </motion.div>
                    
                    <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tight">Ready to <span className="text-green-500">Register?</span></h2>
                    <p className="text-slate-300 text-base mb-8 leading-relaxed">
                      Skip the paperwork. Connect with our admissions team directly via WhatsApp to discuss your career goals and secure your spot in our upcoming cohorts.
                    </p>

                    <div className="space-y-4">
                      <motion.a
                        href="https://wa.me/919840254792" 
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-3 w-full py-5 rounded-2xl bg-green-600 hover:bg-green-500 text-white font-black text-xl shadow-[0_0_20px_rgba(22,163,74,0.2)] transition-all"
                      >
                         <MessageSquare className="w-6 h-6" />
                         WHATSAPP US NOW
                      </motion.a>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Instant Response • 24/7 Support</p>
                    </div>
                 </div>
               </div>
             </motion.div>
           </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
   