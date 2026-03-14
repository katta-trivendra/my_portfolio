import React from 'react';
import { FaBriefcase } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const BriefcaseIcon = FaBriefcase;
  const projectsData = [
    {
      id: 1,
      title: "Explore-Easy",
      description: [
        "Developed a responsive travel booking web application that allows users to explore destinations, compare packages, and plan trips easily.",
        "Implemented intuitive search and filter options for destinations, budgets, and travel dates to improve user experience.",
        "Designed a visually engaging UI with rich imagery, smooth animations, and mobile-first layouts for seamless browsing.",
        "Focused on performance and usability, ensuring fast loading pages, clear navigation, and a smooth booking workflow."
        ],
      image: "✈️",
      technologies: [ "Java",
        "Spring Boot",
        "Hibernate (JPA)",
        "MySQL",
        "RESTful APIs",
        "Maven",
        "HTML5",
        "CSS3",
        "JavaScript"],
      githubLink: "https://github.com/katta-trivendra/Explore-Easy",
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <div className="section-underline"></div>
          <p className="section-subtitle">Here are  the project I've worked on</p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-image">
                <div className="project-icon">
                  {(() => {
                    // Check if it's an image path (starts with / or http, or has image extension)
                    const isImagePath = typeof project.image === 'string' && 
                      (project.image.startsWith('/') || 
                       project.image.startsWith('http') || 
                       /\.(png|jpg|jpeg|gif|webp|svg)$/i.test(project.image));
                    
                    if (isImagePath) {
                      return <img src={project.image} alt={project.title} className="project-img-el" />;
                    }
                    // Special case for briefcase icon
                    if (project.image === '💼') {
                      return React.createElement(BriefcaseIcon, { size: 48 });
                    }
                    // Default: render emoji or text
                    return project.image;
                  })()}
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    {project.liveLink && (
                      <a href={project.liveLink} className="project-link live" target="_blank" rel="noopener noreferrer">
                        <span>🌐</span> Live Demo
                      </a>
                    )}
                    {project.githubLink && (
                      <a href={project.githubLink} className="project-link github" target="_blank" rel="noopener noreferrer">
                        <span>📁</span> Code
                      </a>
                    )}
                  </div>
                </div>
                <div className="project-category">{project.category}</div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                {Array.isArray(project.description) ? (
                  <ul className="project-description project-description-list">
                    {project.description.map((line, i) => (
                      <li key={i} className="project-description-item">{line}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="project-description">{project.description}</p>
                )}
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
