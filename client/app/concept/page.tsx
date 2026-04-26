"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MoveUpRight, Sparkles } from "lucide-react";

export default function ConceptPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Parallax transforms
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Stagger Text variants
  const sentenceVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const letterVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] as const },
    },
  };

  const textToAnimate = "CLOUDLEARN X";

  return (
    <div
      ref={containerRef}
      className="relative bg-[#050505] text-white min-h-[300vh] selection:bg-lime-400 selection:text-black overflow-hidden font-sans"
    >
      {/* Noise overlay for texture */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

      {/* Sticky Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-black/20 border-b border-white/5"
      >
        <div className="text-xl font-bold tracking-tighter uppercase flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-lime-400 animate-pulse" />
          CloudLearn
        </div>
        <ul className="flex items-center gap-8 text-sm font-medium tracking-wide text-white/70">
          <li className="hover:text-lime-400 transition-colors cursor-pointer">Platform</li>
          <li className="hover:text-lime-400 transition-colors cursor-pointer">Studio</li>
          <li className="hover:text-lime-400 transition-colors cursor-pointer">Academy</li>
        </ul>
        <button className="px-6 py-2 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-300 text-sm font-semibold">
          Get Early Access
        </button>
      </motion.nav>

      {/* Hero Section (Sticky) */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY, opacity }} className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-lime-500/20 blur-[120px] rounded-full pointer-events-none"
          />
          
          {/* Main Title */}
          <motion.h1
            variants={sentenceVariant}
            initial="hidden"
            animate="visible"
            className="text-[12vw] font-black leading-none tracking-tighter text-center uppercase"
          >
            {textToAnimate.split("").map((char, index) => (
              <motion.span key={index} variants={letterVariant} className="inline-block relative">
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-xl md:text-2xl font-light text-white/60 max-w-2xl text-center mt-6"
          >
            Redefining the digital education experience with hyper-immersive interfaces and next-generation learning tools.
          </motion.p>
        </motion.div>

        {/* Floating Element */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1, ease: "easeOut" }}
          className="absolute bottom-10 z-20"
        >
          <div className="w-32 h-44 border border-white/10 bg-white/5 backdrop-blur-xl rounded-[2rem] flex flex-col items-center justify-end pb-8 relative overflow-hidden">
             <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-lime-400/20 to-transparent" />
             <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
             <span className="text-[10px] uppercase tracking-widest mt-4 text-white/50">Scroll</span>
          </div>
        </motion.div>
      </div>

      {/* Feature Section 1 */}
      <section className="relative z-20 bg-[#050505] min-h-screen py-32 px-8 md:px-20 border-t border-white/10 rounded-t-[4rem] flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white/10 rounded-full border border-white/10">
                  <Sparkles className="w-5 h-5 text-lime-400" />
                </div>
                <span className="text-sm tracking-widest uppercase text-lime-400 font-semibold">Evolution</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9]">
                BREAK <br /> THE MOLD.
              </h2>
              <p className="mt-8 text-xl text-white/60 font-light max-w-md">
                Standard LMS platforms are obsolete. We are building a dynamic, AI-native environment where courses adapt to you in real time.
              </p>
              
              <button className="mt-12 group flex items-center gap-4 text-lg font-medium">
                <span className="relative overflow-hidden">
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Explore Features</span>
                  <span className="absolute top-0 left-0 inline-block transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-lime-400">Explore Features</span>
                </span>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-black transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </button>
            </motion.div>
          </div>
          
          <div className="relative h-[600px] w-full mix-blend-screen">
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1 }}
               viewport={{ once: true }}
               className="w-full h-full relative"
             >
                {/* Visual Image / 3D Element Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-tr from-lime-500/10 via-teal-500/10 to-transparent rounded-[3rem] border border-white/5 flex items-center justify-center overflow-hidden group">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-lime-400/5" />
                  {/* Using the generated glossy cube image */}
                  <div className="relative w-full h-[120%] -mt-10 animate-[spin_60s_linear_infinite]">
                     <Image 
                       src="/glossy_cube.png" 
                       alt="Glossy Cube" 
                       fill 
                       className="object-contain drop-shadow-[0_0_50px_rgba(163,230,53,0.3)] filter brightness-125 contrast-125"
                     />
                  </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Interstitial Marquee */}
      <section className="py-10 bg-lime-400 text-black overflow-hidden flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
          className="flex text-8xl font-black tracking-tighter uppercase"
        >
          <span className="mx-8">Next-Gen EdTech</span>•
          <span className="mx-8">Limitless Learning</span>•
          <span className="mx-8">Next-Gen EdTech</span>•
          <span className="mx-8">Limitless Learning</span>•
        </motion.div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-32 px-8 md:px-20 bg-[#050505]">
        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 text-center">INTELLIGENT BY DESIGN</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Large Card */}
          <motion.div 
             whileHover={{ y: -10 }}
             className="md:col-span-2 h-[400px] rounded-[2rem] bg-zinc-900/50 border border-white/5 relative overflow-hidden group p-10 flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 w-16 h-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md mb-8">
               <MoveUpRight className="text-white" />
            </div>
            <div className="relative z-10">
              <h4 className="text-3xl font-bold tracking-tight mb-4">AI Course Generation</h4>
              <p className="text-white/50 text-lg max-w-md">Dynamically generate full syllabi, quizzes, and multimedia content based on any prompt inside our studio.</p>
            </div>
          </motion.div>
          
          {/* Small Card */}
          <motion.div 
             whileHover={{ y: -10 }}
             className="h-[400px] rounded-[2rem] bg-lime-400/10 border border-lime-400/20 relative overflow-hidden group p-10 flex flex-col justify-between"
          >
            <div className="relative z-10 w-16 h-16 rounded-full bg-lime-400 flex items-center justify-center text-black mb-8">
               <span className="font-bold">02</span>
            </div>
            <div className="relative z-10">
              <h4 className="text-3xl font-bold tracking-tight mb-4 text-lime-400">Live Code Env</h4>
              <p className="text-white/70">Execute Python, JS, and Rust directly in your browser while watching video lectures.</p>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
