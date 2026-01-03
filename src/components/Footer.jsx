import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "2rem",
        background: "var(--bg-secondary)",
        textAlign: "center",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          marginBottom: "1.5rem",
        }}
      >
        <SocialIcon icon={<FaGithub />} />
        <SocialIcon icon={<FaTwitter />} />
        <SocialIcon icon={<FaLinkedin />} />
      </div>
      <p style={{ color: "var(--text-secondary)" }}>
        © {new Date().getFullYear()} Ahmed. All rights reserved.
      </p>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    style={{
      color: "var(--text-secondary)",
      fontSize: "1.5rem",
      transition: "var(--transition)",
    }}
    onMouseEnter={(e) => (e.target.style.color = "var(--accent-primary)")}
    onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}
  >
    {icon}
  </a>
);

export default Footer;
