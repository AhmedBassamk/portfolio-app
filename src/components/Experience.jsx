import React from "react";
import { useProjects } from "../context/ProjectContext";
import { motion } from "framer-motion";

const Experience = () => {
  const { experience } = useProjects();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-secondary to-secondary pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="luxury-text text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent inline-block">
            Professional Journey
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A timeline of dedication, leadership, and impactful contributions.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-primary/20 ml-4 md:ml-12 space-y-12">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-2 border-primary shadow-[0_0_10px_rgba(212,175,55,0.5)]" />

              <div className="glass p-8 rounded-2xl hover:border-primary/30 transition-all duration-300 group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                      {item.company}
                    </h3>
                    <p className="text-primary/80 font-medium text-lg mt-1">
                      {item.role}
                    </p>
                  </div>
                  {item.duration && (
                    <span className="text-sm px-3 py-1 rounded-full border border-white/10 text-gray-400 mt-2 md:mt-0 self-start md:self-auto">
                      {item.duration}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="text-gray-400 leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
