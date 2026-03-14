import React from 'react';
import { FaJs, FaCss3, FaJava } from 'react-icons/fa';
import { SiSpringboot, SiHibernate, SiOracle, SiHtml5 } from 'react-icons/si';
import './TechStack.css';

const TechStack = () => {
  const technologies = [
    {
      id: 1,
      name: "Java",
      icon: FaJava,
      color: "#61DAFB"
    },
    {
      id: 2,
      name: "Spring Boot",
      icon: SiSpringboot,
      color: "#339933"
    },
    {
      id: 3,
      name: "Hibernate (JPA)",
      icon: SiHibernate,
      color: "#ffffff"
    },
    {
      id: 4,
      name: "Oracle Sql",
      icon: SiOracle,
      color: "#47A248"
    },
    {
      id: 5,
      name: "Html",
      icon: SiHtml5,
      color: "#06B6D4"
    },
    {
      id: 6,
      name: "Css",
      icon: FaCss3,
      color: "#F7DF1E"
    },
   
    {
      id: 7,
      name: "JavaScript",
      icon: FaJs,
      color: "#F7DF1E"
    }
  
  ];

  return (
    <section id="tech-stack" className="tech-stack-section">
      <div className="tech-stack-container">
        <div className="section-header">
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle">Technologies and tools I've worked with in my professional experience.</p>
        </div>

        <div className="tech-grid">
          {technologies.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <div 
                key={tech.id} 
                className="tech-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="tech-icon" style={{ color: tech.color }}>
                  {IconComponent({ size: 32 })}
                </div>
                <h3 className="tech-name">{tech.name}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
