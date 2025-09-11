import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCube, Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './ProjectsSwiper.css';

const ProjectsSwiper = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Handle text animation when slide changes
  useEffect(() => {
    if (activeIndex !== null) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 600); // Match animation duration
      return () => clearTimeout(timer);
    }
  }, [activeIndex]);

  // Sample project data with images - replace with actual data
  const projectData = projects.length > 0 ? projects.map((blog, index) => ({
    id: blog._id,
    title: blog.title || `Project ${index + 1}`,
    description: blog.content ? blog.content.substring(0, 200) + '...' : 'Project description coming soon...',
    image: blog.image || `https://via.placeholder.com/600x400/0f0c29/ffffff?text=Project+${index + 1}`,
    technologies: blog.technologies || ['React', 'Node.js', 'MongoDB'],
    demoLink: blog.demoLink || '#',
    githubLink: blog.githubLink || '#'
  })) : [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with modern UI/UX, payment integration, and admin dashboard.',
      image: 'https://via.placeholder.com/600x400/f97316/ffffff?text=E-Commerce',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team features.',
      image: 'https://via.placeholder.com/600x400/e11d48/ffffff?text=Task+Manager',
      technologies: ['React', 'Express', 'PostgreSQL', 'Socket.io'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A beautiful weather dashboard with location-based forecasts and interactive maps.',
      image: 'https://via.placeholder.com/600x400/c026d3/ffffff?text=Weather+App',
      technologies: ['React', 'OpenWeather API', 'Chart.js'],
      demoLink: '#',
      githubLink: '#'
    }
  ];

  const activeProject = projectData[activeIndex];

  return (
    <div className="projects-swiper-container">
      <div className="swiper-left">
        <Swiper
          effect={'cube'}
          grabCursor={true}
          loop={true}
          cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          modules={[EffectCube, Pagination, Navigation, Autoplay]}
          className="projects-swiper"
          onSlideChange={(swiper) => {
            // Trigger fade out animation
            setIsAnimating(true);
            // Update index after a brief delay for smooth transition
            setTimeout(() => {
              setActiveIndex(swiper.realIndex);
            }, 150);
          }}
        >
          {projectData.map((project, index) => (
            <SwiperSlide key={project.id}>
              <div className="swiper-slide-content">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                  loading="lazy"
                />
                <div className="slide-overlay">
                  <h3>{project.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="swiper-right">
        <div className={`project-details ${isAnimating ? 'animate-fade-out' : 'animate-fade-in'}`}>
          <div className="project-header">
            <h2 className="project-title">{activeProject.title}</h2>
            <div className="project-number">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="total">/{String(projectData.length).padStart(2, '0')}</span>
            </div>
          </div>

          <div className="project-description">
            <p>{activeProject.description}</p>
          </div>

          <div className="project-technologies">
            <h4>Technologies Used:</h4>
            <div className="tech-tags">
              {activeProject.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>

          <div className="project-actions">
            <a href={activeProject.demoLink} className="project-btn primary" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 6H6C4.89543 6 4 6.89543 4 8V18C4 19.1046 4.89543 20 6 20H16C17.1046 20 18 19.1046 18 18V14M14 4H20M20 4V10M20 4L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View Demo
            </a>
            <a href={activeProject.githubLink} className="project-btn secondary" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C17.2 15.17 19.5 14.35 19.5 10.3C19.5 9.25 19.15 8.3 18.5 7.55C18.8037 6.88532 18.9674 6.14736 18.97 5.4C18.97 4.9 18.9 4.35 18.79 3.85C19.5499 3.66332 20.2571 3.31334 20.89 2.83C21.39 3.53 21.74 4.35 21.89 5.25C22.29 7.75 21.74 9.25 20.24 10.75C20.64 12.75 19.64 14.25 17.14 15.25C16.79 15.65 16.36 16 15.89 16.3C15.71 16.65 15.5 17 15.24 17.4C14.96 17.78 14.61 18.13 14.19 18.44C13.77 18.75 13.29 19 12.75 19.05C12.21 19 11.73 18.75 11.31 18.44C10.89 18.13 10.54 17.78 10.26 17.4C10 17 9.79 16.65 9.61 16.3C9.14 16 8.71 15.65 8.36 15.25C6.21 14.15 5.36 12.45 5.76 10.25C5.11 9.25 4.76 8.35 4.36 7.55C3.71 8.3 3.36 9.25 3.36 10.3C3.36 14.35 5.66 15.17 7.8 15.52C7.4671 15.8634 7.2111 16.2738 7.049 16.7238C6.8869 17.1738 6.8225 17.6532 6.86 18.13V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSwiper;
