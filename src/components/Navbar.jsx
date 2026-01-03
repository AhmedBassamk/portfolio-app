import React, { useState, useEffect } from "react";
import { FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // يراقب عناصر في الصفحة ويخبرك متى تدخل أو تطلع من شاشة المستخدم
    const observer = new IntersectionObserver(
      (observe) => {
        observe.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    const sections = ["skills", "projects", "experience", "contact"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Helper for smooth scroll
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full px-8 py-4 z-50 transition-all duration-300 flex justify-between items-center ${
        scrolled
          ? "bg-secondary/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-2">
        <FaRocket className="text-primary text-2xl" />
        <h2 className="luxury-text font-bold text-xl tracking-widest text-white">
          AHMED<span className="text-primary"> BASSAM</span>
        </h2>
      </div>

      <div className="flex gap-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-sm uppercase tracking-wider transition-colors duration-300 ${
            activeSection === ""
              ? "text-primary font-bold"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Home
        </button>
        {["skills", "projects", "experience", "contact"].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item)}
            className={`relative text-sm uppercase tracking-wider transition-colors duration-300 ${
              activeSection === item
                ? "text-primary font-bold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {item}
            {activeSection === item && (
              <motion.div
                layoutId="underline"
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary shadow-glow"
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
