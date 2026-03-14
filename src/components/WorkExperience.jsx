import React, { useEffect, useState } from 'react';
import './WorkExperience.css';

const WorkExperience = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const experienceSection = document.getElementById('experience');
      
      if (experienceSection) {
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Get the section's position relative to the document
        const sectionTop = experienceSection.offsetTop;
        const sectionHeight = experienceSection.offsetHeight;
        
        // Calculate progress based on scroll position
        // Progress starts when section top enters viewport (at 50% of viewport height)
        // Progress completes when section bottom reaches 50% of viewport height
        const triggerPoint = windowHeight * 0.5; // Middle of viewport
        const sectionStart = sectionTop - triggerPoint;
        const sectionEnd = sectionTop + sectionHeight - triggerPoint;
        
        let progress = 0;
        
        if (scrollTop < sectionStart) {
          // Haven't reached the section yet
          progress = 0;
        } else if (scrollTop > sectionEnd) {
          // Scrolled past the section
          progress = 100;
        } else {
          // Scrolling through the section
          const scrolled = scrollTop - sectionStart;
          const totalScrollable = sectionEnd - sectionStart;
          progress = (scrolled / totalScrollable) * 100;
        }
        
        // Clamp between 0 and 100 and round for smooth updates
        setScrollProgress(Math.round(Math.min(100, Math.max(0, progress))));
      }
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', throttledScroll);
  }, []);

  const workData = [
    {
      id: 1,
      company: "Varahi Visual Institute",
      position: "Frontend Developer (Website)",
      duration: "—",
      location: "Remote",
      type: "Frontend",
      description:
        "Developed and maintained the Varahi Visual Institute website UI with a focus on responsive layouts, clean design, and smooth navigation. Built reusable components, improved page structure, and ensured cross-browser compatibility for a consistent user experience.",
      achievements: [
        "Implemented responsive, mobile-first pages to improve usability across devices.",
        "Created reusable UI components to speed up development and keep styling consistent.",
        "Improved site performance and SEO basics through better structure and optimized assets.",
        "Ensured cross-browser compatibility and fixed UI bugs based on testing feedback."
      ],
      technologies: [
        "React",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Design",
        "Git",
        "UI Testing"
      ],
      logo: "💼"
    }
    
    
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Work Experience</h2>
          <div className="section-underline"></div>
          <p className="section-subtitle">My professional journey and achievements</p>
        </div>

                 <div 
                   className="experience-timeline" 
                   style={{ '--progress': `${scrollProgress}%` }}
                 >
           {workData.map((job, index) => (
            <div key={job.id} className="experience-item">
              <div className="experience-icon">
                <div className="icon-circle">
                  <span className="icon">{job.logo}</span>
                </div>
                <div className="timeline-line"></div>
              </div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <div className="job-info">
                    <h3 className="position">{job.position}</h3>
                    <h4 className="company">{job.company}</h4>
                  </div>
                  <div className="job-meta">
                    <span className="duration">{job.duration}</span>
                    <span className="location">{job.location}</span>
                    <span className="job-type">{job.type}</span>
                  </div>
                </div>
                
                <p className="description">{job.description}</p>
                
                <div className="achievements">
                  <h5 className="achievements-title">Key Achievements:</h5>
                  <ul className="achievements-list">
                    {job.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="achievement-item">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="technologies">
                  {job.technologies.map((tech, techIndex) => (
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

export default WorkExperience;
