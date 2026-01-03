import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section style={{ padding: "8rem 2rem", position: "relative" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-text"
          style={{ fontSize: "3.5rem", marginBottom: "2rem" }}
        >
          Let's Work Together
        </motion.h2>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.2rem",
            marginBottom: "3rem",
          }}
        >
          Have a project in mind? Let's build something legendary.
        </p>

        <form
          className="glass"
          style={{
            padding: "3rem",
            borderRadius: "1.5rem",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem",
            }}
          >
            <Input placeholder="Name" />
            <Input placeholder="Email" />
          </div>
          <Input placeholder="Subject" />
          <textarea
            placeholder="Message"
            rows="5"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "white",
              padding: "1rem",
              borderRadius: "0.5rem",
              width: "100%",
              resize: "none",
              fontFamily: "inherit",
            }}
          />
          <button
            style={{
              background: "var(--accent-primary)",
              color: "white",
              padding: "1rem",
              borderRadius: "0.5rem",
              fontWeight: 600,
              fontSize: "1.1rem",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

const Input = ({ placeholder }) => (
  <input
    placeholder={placeholder}
    style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.1)",
      color: "white",
      padding: "1rem",
      borderRadius: "0.5rem",
      width: "100%",
      outline: "none",
    }}
  />
);

export default Contact;
