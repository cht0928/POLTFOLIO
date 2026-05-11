import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail, Twitter, ChevronRight, Menu, X, ArrowLeft, ArrowRight, Monitor } from "lucide-react";
import { useState, useEffect } from "react";

import project1 from './assets/project1.jpg';
import project2 from './assets/project2.jpg';
import project3 from './assets/project3.jpg';
import project4 from './assets/project4.jpg';
import project5 from './assets/project5.jpg';
import project6 from './assets/project6.jpg';

const PROJECTS = [
  {
    id: "01",
    title: '节水不停，物种不"停"',
    subtitle: "SPECIES NOT STOPPING",
    category: "GRAPHIC DESIGN / MIDJOURNEY + PS",
    image: project1,
    description: "本系列海报聚焦'缺水体验'单元，以四种依赖特定水域生存的珍稀物种为核心载体，用空矿泉水瓶的材质构建视觉张力。该作品在2025年第十届'两岸新锐设计竞赛·华灿奖'赛区赛中荣获二等奖。",
    extraInfo: "Midjourney / Adobe Photoshop"
  },
  {
    id: "02",
    title: "超能",
    subtitle: "FLORAL RESONANCE",
    category: "ADVERTISING / VISUAL COMM",
    image: project2,
    description: "将抽象的香气改为具象化的森林，通过视觉错觉，将洗净的衣物与自然生态合二为一，强调超能洗衣液天然、清新、持久留香的产品特性。",
    extraInfo: "NanoBanana/Midjourney/Adobe Photoshop"
  },
  {
    id: "03",
    title: "杰士邦",
    subtitle: "FRUIT SCENT SERIES",
    category: "PRODUCT DESIGN / BRANDING",
    image: project3,
    description: "广告设计",
    extraInfo: "豆包/NanoBanana/Adobe Photoshop"
  },
  {
    id: "04",
    title: "贵州百灵",
    subtitle: "COUGH RELIEF",
    category: "ADVERTISING DESIGN",
    image: project4,
    description: "广告设计",
    extraInfo: "Adobe Photoshop"
  },
  {
    id: "05",
    title: "庆祝祖国成立75周年",
    subtitle: "NATIONAL STAMPS",
    category: "POSTAGE DESIGN",
    image: project5,
    description: "广告设计",
    extraInfo: "Adobe Photoshop"
  },
  {
    id: "06",
    title: "楚辞九霄神梦",
    subtitle: "DREAM SERIES",
    category: "DIGITAL ART / 3D DESIGN",
    image: project6,
    description: "广告设计",
    extraInfo: "Adobe Illustrator"
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "projects">("home");
  const [currentProjectIdx, setCurrentProjectIdx] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nextProject = () => {
    setCurrentProjectIdx((prev) => (prev + 1) % PROJECTS.length);
  };

  const prevProject = () => {
    setCurrentProjectIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  return (
    <div className="h-screen w-screen crt-screen overflow-hidden cursor-crosshair">
      <div className="scanline-move"></div>
      <div className="crt-bezel"></div>
      
      <div className="crt-container">
        <div className="pixel-grid"></div>
        <div className="noise-overlay"></div>
        <div className="static-lines"></div>
        <div className="color-fringe"></div>
        <div className="flicker-overlay"></div>
        <div className="vignette-overlay"></div>
        
        {/* Top bar info */}
        <div className="flex justify-between items-start mb-8 text-[10px] tracking-[0.2em] uppercase opacity-60 relative z-10">
          <div className="flex flex-col gap-1">
            <span>Signal: OKAY_STABLE</span>
            <span>Freq: 144.02 MHz</span>
            <span>Link: SECURE</span>
          </div>
          <div className="text-right">
            <span>Local Time: {time}</span>
            <br />
            <span>ID: FURUKAWA_ELK_092</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {currentPage === "home" ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col justify-center items-center relative"
            >
              <div className="text-center group relative z-10">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 opacity-60 text-xs font-bold tracking-[0.5em] uppercase"
                >
                  个人作品集
                </motion.div>
                <h1 className="text-huge-pixel glitch-text mb-4 text-glow-blue font-[family-name:var(--font-pixel)] relative z-10" style={{ textShadow: '0 0 20px rgba(0, 238, 255, 0.8), 0 0 40px rgba(0, 238, 255, 0.4), 2px 2px 0 rgba(0, 0, 0, 0.8)' }}>
                  PORTFOLIO
                </h1>
                <p className="text-sm tracking-[0.2em] opacity-70 mb-12 font-[family-name:var(--font-pixel)] relative z-10" style={{ textShadow: '0 0 10px rgba(51, 255, 102, 0.6)' }}>VISUAL COMMUNICATION / INTERACTIVE DESIGN</p>
                
                <button 
                  onClick={() => setCurrentPage("projects")}
                  className="px-12 py-4 border-2 border-crt-text hover:bg-crt-text hover:text-black transition-all font-bold tracking-[0.3em] flex items-center gap-4 mx-auto font-[family-name:var(--font-pixel)]"
                >
                  <Monitor size={20} />
                  点此进入
                </button>
              </div>

              {/* Decorative elements */}
              <div className="absolute bottom-0 left-0 w-32 h-32 border-l border-b border-crt-text/20"></div>
              <div className="absolute top-0 right-0 w-32 h-32 border-r border-t border-crt-text/20"></div>
              
              <div className="absolute bottom-12 right-0 text-[10px] opacity-20 uppercase tracking-widest text-right">
                <p>&copy; 2024 ELK STUDIO</p>
                <p>ALL SYSTEMS OPERATIONAL</p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="projects"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col md:grid md:grid-cols-12 gap-8 relative"
            >
              {/* Back button */}
              <button 
                onClick={() => setCurrentPage("home")}
                className="absolute -top-12 left-0 nav-btn flex items-center gap-2"
              >
                <ArrowLeft size={14} /> EXIT_TO_MAIN
              </button>

              {/* Project Content */}
              <div className="hidden md:flex md:col-span-1 flex-col justify-between py-12 text-[10px] opacity-40 tracking-widest uppercase items-center">
                 <div className="writing-vertical-rl rotate-180">PROJECT DATA / VOL {PROJECTS[currentProjectIdx].id}</div>
                 <div className="h-24 w-[1px] bg-crt-text/20"></div>
                 <div className="writing-vertical-rl">VERIFIED ARCHIVE</div>
              </div>

              <div className="md:col-span-11 grid grid-cols-1 md:grid-cols-11 gap-8 items-center h-full">
                <div className="md:col-span-4 flex flex-col justify-center gap-8">
                  <div className="space-y-2">
                    <span className="text-[12px] text-crt-blue text-glow-blue opacity-80 uppercase tracking-widest">
                       {PROJECTS[currentProjectIdx].category}
                    </span>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none font-[family-name:var(--font-pixel)]">
                      {PROJECTS[currentProjectIdx].title}
                    </h2>
                    <p className="text-xl opacity-80 italic font-[family-name:var(--font-pixel)]">{PROJECTS[currentProjectIdx].subtitle}</p>
                  </div>
                  
                  <div className="content-frame space-y-6">
                    <p className="text-sm leading-relaxed opacity-70">
                      {PROJECTS[currentProjectIdx].description}
                    </p>
                    <div className="pt-4 border-t border-crt-text/10 flex justify-between items-center text-[10px] tracking-widest">
                       <span className="opacity-40 uppercase">Tools & Tech:</span>
                       <span className="text-crt-blue">{PROJECTS[currentProjectIdx].extraInfo}</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={prevProject} className="nav-btn flex-1 flex justify-center py-4"><ArrowLeft size={20} /></button>
                    <button onClick={nextProject} className="nav-btn flex-1 flex justify-center py-4"><ArrowRight size={20} /></button>
                  </div>
                </div>

                <div className="md:col-span-7 h-full flex items-center justify-center relative group z-10">
                  <motion.div 
                    key={PROJECTS[currentProjectIdx].id}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full max-h-[70vh] border border-crt-text/20 p-2 relative bg-black/80"
                  >
                    <img 
                      src={PROJECTS[currentProjectIdx].image} 
                      alt={PROJECTS[currentProjectIdx].title}
                      className="w-full h-full object-cover transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Crosshair decoration */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-l border-t border-crt-text/40"></div>
                    <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-crt-text/40"></div>
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-l border-b border-crt-text/40"></div>
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-b border-crt-text/40"></div>
                  </motion.div>
                </div>
              </div>

              {/* Progress dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 opacity-40">
                {PROJECTS.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-2 h-2 rounded-full ${i === currentProjectIdx ? 'bg-crt-text scale-125' : 'bg-crt-text/20'}`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* System Bar */}
        <div className="mt-auto pt-4 border-t border-crt-text/10 flex justify-between items-center text-[10px] tracking-widest opacity-40">
           <div className="flex gap-8">
              <span>CPU: {Math.floor(Math.random() * 20) + 10}%</span>
              <span>MEM: {Math.floor(Math.random() * 100) + 200}MB</span>
              <span className="animate-pulse text-crt-text">SYSTEM_ACTIVE</span>
           </div>
           <div className="flex gap-4">
              <Github size={14} className="hover:text-crt-text cursor-pointer transition-colors" />
              <Twitter size={14} className="hover:text-crt-text cursor-pointer transition-colors" />
              <Mail size={14} className="hover:text-crt-text cursor-pointer transition-colors" />
           </div>
        </div>
      </div>
    </div>
  );
}
