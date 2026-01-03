import React from "react";
import { motion } from "framer-motion";
import { useProjects } from "../context/ProjectContext";

const Skills = () => {
  const { skills } = useProjects();

  return (
    <section className="py-24 relative overflow-hidden bg-secondary/50">
      {/* Background Decoration */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-end gap-6 mb-16"
        >
          <h2 className="luxury-text text-5xl md:text-6xl font-bold text-white leading-none">
            Tech<span className="text-primary">Stack</span>
          </h2>
          <div className="h-1 flex-1 bg-white/10 rounded-full mb-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-primary/50" />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 flex flex-col items-center justify-center gap-4 transition-all duration-300 bg-secondary hover:bg-white/5">
                <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center p-3 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon &&
                  (skill.icon.includes("/") || skill.icon.includes("http")) ? (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <div
                      className={`text-4xl text-gray-500 group-hover:text-primary transition-colors duration-300 ${skill.icon}`}
                    />
                  )}
                </div>
                <h3 className="text-sm font-medium tracking-wider text-gray-400 group-hover:text-white transition-colors duration-300">
                  {skill.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
