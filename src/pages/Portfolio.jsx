import React from "react";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useProjects } from "../context/ProjectContext";
import ProjectCard from "../components/ProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import CustomCursor from "../components/CustomCursor";
import ScrollToTop from "../components/ScrollToTop";
import Navbar from "../components/Navbar";

const Portfolio = () => {
  const { projects } = useProjects();

  return (
    <div className="bg-secondary min-h-screen text-white overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <Hero />
      <div id="skills">
        <Skills />
      </div>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="luxury-text text-5xl md:text-6xl font-bold mb-16 text-center bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
          Featured Works
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {projects.length === 0 && (
          <div className="text-center py-16 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
            <p className="text-gray-400 text-lg">No projects showcased yet.</p>
          </div>
        )}
      </section>

      <div id="experience">
        <Experience />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Portfolio;
