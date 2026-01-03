import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(212,175,55,0.1),_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-6 relative"
        >
          <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full"></div>
          <span className="relative text-primary uppercase tracking-[0.2em] text-sm font-semibold border border-primary/30 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm">
            Architecting the Future
          </span>
        </motion.div>

        <motion.h1
          className="luxury-text text-6xl md:text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-white block">HELLO, I AM</span>
          <span className="bg-gradient-to-r from-primary via-white to-primary bg-clip-text text-transparent">
            AHMED BASSAM
          </span>
        </motion.h1>

        <motion.p
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-2 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          A Creative Developer building{" "}
          <span className="text-primary/90">legendary</span> web experiences.
          Specializing in high-performance Frontends & robust Backends.
        </motion.p>

        <motion.div
          className="flex justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {[FaGithub, FaLinkedin, FaTwitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-primary hover:text-primary hover:scale-110 transition-all duration-300 bg-secondary shadow-lg group"
            >
              <Icon className="text-xl group-hover:shadow-glow" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
