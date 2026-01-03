import { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const ProjectContext = createContext();

export const useProjects = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch Projects
      const projectsRes = await fetch(`${API_BASE_URL}/api/projects`);
      const projectsData = await projectsRes.json();
      setProjects(projectsData.data || []);

      // Fetch Skills
      const skillsRes = await fetch(`${API_BASE_URL}/api/skills`);
      const skillsData = await skillsRes.json();
      setSkills(skillsData.data || []);

      // Fetch Experience
      const expRes = await fetch(`${API_BASE_URL}/api/experience`);
      const expData = await expRes.json();
      setExperience(expData.data || []);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addProject = async (project) => {
    // Ideally post to API
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        skills,
        experience,
        loading,
        addProject,
        deleteProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
