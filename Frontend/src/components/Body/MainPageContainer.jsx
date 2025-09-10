import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "./BlogCardContainer/BlogCard";
import "./MainPageContainer.css";

const MainPageContainer = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:3000/api/blogs');
                setBlogs(response.data);
            } catch (err) {
                setError('Failed to fetch blogs');
                console.error('Error fetching blogs:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    if (loading) {
        return (
            <div className="main-container">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading portfolio...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="main-container">
                <div className="error-container">
                    <h2>Oops! Something went wrong</h2>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="main-container">
            {/* Hero Section */}
            <section className="hero-section" id="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Welcome to My Portfolio</h1>
                    <p className="hero-subtitle">
                        Full-Stack Developer & Creative Writer
                    </p>
                    <div className="hero-description">
                        <p>
                            Crafting digital experiences through code and storytelling.
                            Explore my journey through projects, thoughts, and innovations.
                        </p>
                    </div>
                    <div className="hero-actions">
                        <button className="cta-button primary">View My Work</button>
                        <button className="cta-button secondary">Get In Touch</button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="hero-image-placeholder">
                        <div className="hero-icon">👨‍💻</div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section" id="about">
                <div className="section-container">
                    <div className="section-header">
                        <h2 className="section-title">About Me</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className="about-content">
                        <div className="about-text">
                            <p>
                                I'm a passionate full-stack developer with a love for creating
                                beautiful, functional web applications. When I'm not coding,
                                you'll find me writing about technology, design, and life experiences.
                            </p>
                            <p>
                                My journey in tech has been driven by curiosity and the desire
                                to solve real-world problems through innovative solutions.
                            </p>
                        </div>

                        <div className="technologies-section">
                            <h3 className="technologies-title">Technologies I Work With</h3>
                            <div className="technologies-grid">
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="SQL" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" alt="Supabase" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" className="technology-icon" />
                                </div>
                                <div className="technology-item">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="technology-icon" />
                                </div>
                            </div>
                        </div>

                        <div className="about-details">
                            <div className="about-stats">
                                <div className="stat-item">
                                    <span className="stat-number">{blogs.length}+</span>
                                    <span className="stat-label">Projects</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">2+</span>
                                    <span className="stat-label">Years Experience</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">10+</span>
                                    <span className="stat-label">Technologies</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects/Work Section */}
            <section className="projects-section" id="projects">
                <div className="section-container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Projects</h2>
                        <div className="section-divider"></div>
                        <p className="section-subtitle">
                            A showcase of my recent work and creative endeavors
                        </p>
                    </div>

                    <div className="projects-grid">
                        {blogs.length === 0 ? (
                            <div className="empty-state">
                                <h3>No projects yet</h3>
                                <p>Projects will be showcased here soon!</p>
                            </div>
                        ) : (
                            blogs.map((blog) => (
                                <BlogCard key={blog._id} blog={blog} />
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="contact-section" id="contact">
                <div className="section-container">
                    <div className="section-header">
                        <h2 className="section-title">Let's Connect</h2>
                        <div className="section-divider"></div>
                        <p className="section-subtitle">
                            Ready to collaborate or just want to say hello?
                        </p>
                    </div>
                    <div className="contact-content">
                        <div className="contact-info">
                            <div className="contact-card">
                                <div className="contact-icon-wrapper">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="currentColor"/>
                                        </svg>
                                    </div>
                                    <div className="icon-glow"></div>
                                </div>
                                <div className="contact-details">
                                    <h4>Email</h4>
                                    <p>hello@portfolio.dev</p>
                                    <div className="contact-action">
                                        <button className="contact-link">Send Email</button>
                                    </div>
                                </div>
                            </div>
                            <div className="contact-card">
                                <div className="contact-icon-wrapper">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor"/>
                                        </svg>
                                    </div>
                                    <div className="icon-glow"></div>
                                </div>
                                <div className="contact-details">
                                    <h4>Location</h4>
                                    <p>Remote / Worldwide</p>
                                    <div className="contact-action">
                                        <button className="contact-link">View Map</button>
                                    </div>
                                </div>
                            </div>
                            <div className="contact-card">
                                <div className="contact-icon-wrapper">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 6H16V4C16 2.89 15.11 2 14 2H10C8.89 2 8 2.89 8 4V6H4C2.89 6 2.01 6.89 2.01 8L2 19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM10 4H14V6H10V4ZM20 19H4V8H20V19Z" fill="currentColor"/>
                                        </svg>
                                    </div>
                                    <div className="icon-glow"></div>
                                </div>
                                <div className="contact-details">
                                    <h4>Status</h4>
                                    <p>Open to Opportunities</p>
                                    <div className="contact-action">
                                        <button className="contact-link">View Resume</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="contact-cta">
                            <div className="cta-card">
                                <div className="cta-content">
                                    <h3>Start a Conversation</h3>
                                    <p>Have a project in mind? Let's discuss how we can work together.</p>
                                    <div className="cta-buttons">
                                        <button className="cta-button primary large">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" fill="currentColor"/>
                                            </svg>
                                            Send Message
                                        </button>
                                        <button className="cta-button secondary large">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10C2.38 10 2.38 10 2.38 10C2.38 12.11 3.86 13.85 5.82 14.24C5.46 14.34 5.08 14.39 4.69 14.39C4.42 14.39 4.15 14.36 3.89 14.31C4.43 16 6 17.26 7.89 17.29C6.43 18.45 4.58 19.13 2.56 19.13C2.22 19.13 1.88 19.11 1.54 19.07C3.44 20.29 5.7 21 8.12 21C16 21 20.33 14.46 20.33 8.79C20.33 8.6 20.33 8.42 20.32 8.23C21.16 7.63 21.88 6.87 22.46 6Z" fill="currentColor"/>
                                            </svg>
                                            Connect on LinkedIn
                                        </button>
                                    </div>
                                </div>
                                <div className="cta-decoration">
                                    <div className="decoration-circle"></div>
                                    <div className="decoration-triangle"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default MainPageContainer;