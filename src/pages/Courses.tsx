import { useState } from "react";
import { useRoute, Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COURSES } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Code, GraduationCap, ArrowLeft, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CoursesPage() {
  const [match, params] = useRoute("/courses/:category");
  const category = params?.category as keyof typeof COURSES | undefined;

  const categories = [
    { 
      id: "finance", 
      name: "Finance & Corporate", 
      description: "Elite certifications including ACS, CA, and CFA for global leadership.",
      icon: GraduationCap, 
      color: "text-blue-400", 
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      gradient: "from-blue-500/20 to-transparent"
    },
    { 
      id: "tech", 
      name: "Modern Technology", 
      description: "Master full-stack development, AI, and business intelligence.",
      icon: Code, 
      color: "text-emerald-400", 
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      gradient: "from-emerald-500/20 to-transparent"
    },
    { 
      id: "gurukulam", 
      name: "Gurukulam", 
      description: "Explore the depths of Vedas and ancient spiritual learning tracks.",
      icon: BookOpen, 
      color: "text-amber-400", 
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      gradient: "from-amber-500/20 to-transparent"
    },
  ];

  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);

  const activeCourses = category ? COURSES[category] : [];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500/30">
      <Navbar />
      <main className="pt-32 pb-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-emerald-500/10 to-transparent blur-[120px] -z-10" />
        
        <div className="w-full px-6 relative z-10">
          <AnimatePresence mode="wait">
            {!category ? (
              <motion.div 
                key="selection"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                <div className="text-center mb-20">
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6"
                  >
                    <Sparkles className="w-3 h-3" /> Professional Learning Tracks
                  </motion.div>
                  <h1 className="text-5xl md:text-8xl font-black mb-6 uppercase tracking-tighter leading-none">
                    Architect Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Future Mastery</span>
                  </h1>
                  <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
                    Select a specialized track to access elite curriculum designed for modern industry excellence.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
                  {categories.map((cat, idx) => (
                    <Link key={cat.id} href={`/courses/${cat.id}`}>
                      <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`group relative cursor-pointer p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] bg-slate-900/50 border ${cat.border} hover:bg-slate-900 transition-all duration-[800ms] overflow-hidden h-full flex flex-col`}
                        onMouseMove={(e) => {
                          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                          const x = e.clientX - rect.left;
                          const y = e.clientY - rect.top;
                          (e.currentTarget as HTMLElement).style.setProperty('--glow-x', `${x}px`);
                          (e.currentTarget as HTMLElement).style.setProperty('--glow-y', `${y}px`);
                        }}
                      >
                        <div 
                          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[800ms] rounded-2xl md:rounded-[2.5rem]`}
                          style={{
                            background: `radial-gradient(circle 400px at var(--glow-x, 50%) var(--glow-y, 50%), ${cat.id === 'finance' ? 'rgba(59, 130, 246, 0.3)' : cat.id === 'tech' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(217, 119, 6, 0.3)'}, transparent 70%)`
                          }}
                        />
                        
                        <div className={`relative z-10 w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl ${cat.bg} flex items-center justify-center mb-4 md:mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-[800ms]`}>
                          <cat.icon className={`w-5 h-5 md:w-8 md:h-8 ${cat.color} group-hover:text-white transition-colors duration-[800ms]`} />
                        </div>
                        
                        <div className="relative z-10 flex-grow">
                          <h3 className="text-sm md:text-3xl font-black uppercase tracking-tight mb-2 md:mb-4 text-white group-hover:text-white transition-all duration-300">{cat.name}</h3>
                          <p className="text-slate-400 text-xs md:text-lg leading-relaxed mb-4 md:mb-8 transition-all duration-300 font-heading line-clamp-2 md:line-clamp-none">{cat.description}</p>
                        </div>

                        <div className="relative z-10 flex items-center gap-2 text-[10px] md:text-sm font-black uppercase tracking-widest text-emerald-500 group-hover:text-white group-hover:gap-4 transition-all duration-[800ms]">
                          Explore <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="vertical"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <Link href="/courses">
                  <button className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-emerald-400 cursor-pointer mb-12 transition-colors group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to tracks
                  </button>
                </Link>
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-white/10 pb-12">
                  <div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
                      {category} <span className="text-emerald-500">Track</span>
                    </h1>
                    <p className="text-slate-400 text-lg">Specialized professional certification tracks for {category} mastery.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest">
                      {activeCourses.length} Programs Available
                    </div>
                  </div>
                </div>
                
                <div className={`grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 w-full transition-all duration-500 ${selectedCourse ? 'blur-md brightness-50 pointer-events-none scale-95' : ''}`}>
                  {activeCourses.map((course: any, idx: number) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className={`group relative w-full aspect-square flex flex-col items-center justify-center p-3 md:p-6 rounded-2xl md:rounded-[2.5rem] bg-white/5 border border-white/5 hover:bg-slate-900 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer overflow-hidden`}
                      onClick={() => setSelectedCourse(course)}
                    >
                      <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 font-bold mb-2 md:mb-4 text-sm md:text-base">
                        {idx + 1}
                      </div>
                      <h3 className="text-xs sm:text-sm md:text-2xl font-black text-slate-200 text-center px-1 md:px-4 uppercase tracking-tight line-clamp-3">
                        {course.title}
                      </h3>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {selectedCourse && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedCourse(null)}
                  className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[60] cursor-pointer"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-xl z-[70]"
                >
                  <div className="relative bg-slate-900 border border-emerald-500/30 rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                    <div className="absolute top-0 right-0 p-6">
                      <button 
                        onClick={() => setSelectedCourse(null)}
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                      >
                        <ChevronRight className="w-6 h-6 rotate-90" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-black text-xl">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none">
                        {selectedCourse.title}
                      </h2>
                    </div>

                    <div className="space-y-6 mb-10">
                      <p className="text-slate-300 text-lg leading-relaxed font-heading">
                        {selectedCourse.description}
                      </p>
                    </div>

                    <Button asChild size="lg" className="w-full rounded-2xl h-16 bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)] text-lg font-black uppercase tracking-widest">
                      <Link href="/connect">
                        Inquire Now
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}
