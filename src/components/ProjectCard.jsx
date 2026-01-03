import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project, onDelete }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      style={{
        background: "var(--bg-card)",
        borderRadius: "1rem",
        overflow: "hidden",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{ height: "200px", overflow: "hidden", position: "relative" }}
      >
        <img
          src={
            project.image ||
            "https://via.placeholder.com/400x200?text=Project+Image"
          }
          alt={project.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
          }}
        />
      </div>

      <div
        style={{
          padding: "1.5rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3
          style={{
            fontSize: "1.5rem",
            marginBottom: "0.5rem",
            fontWeight: 600,
          }}
        >
          {project.title}
        </h3>

        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "1rem",
          }}
        >
          {project.tags?.split(",").map((tag, i) => (
            <span
              key={i}
              style={{
                fontSize: "0.8rem",
                padding: "0.2rem 0.6rem",
                background: "rgba(139, 92, 246, 0.2)",
                color: "var(--accent-primary)",
                borderRadius: "1rem",
                border: "1px solid rgba(139, 92, 246, 0.3)",
              }}
            >
              {tag.trim()}
            </span>
          ))}
        </div>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.95rem",
            marginBottom: "1.5rem",
            flex: 1,
          }}
        >
          {project.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--accent-primary)",
              }}
            >
              Visit <FaExternalLinkAlt size={12} />
            </a>
          )}

          {onDelete && (
            <button
              onClick={() => onDelete(project.id)}
              style={{
                background: "#ef4444",
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "0.9rem",
              }}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
