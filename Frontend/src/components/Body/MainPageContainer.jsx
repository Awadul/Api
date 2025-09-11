import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import Typewriter from "typewriter-effect";
import BlogCard from "./BlogCardContainer/BlogCard";
import ProjectsSwiper from "./ProjectsSwiper";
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
                <div className="hero-container">
                    <div className="hero-content">
                        <div className="hero-text-content">
                            <div className="hero-greeting">
                                <span className="greeting-text">Hello, I'm</span>
                                <div className="greeting-accent"></div>
                            </div>
                            <h1 className="hero-title">
                                <span className="title-text">Muhammad Awais Abdullah</span>
                            </h1>
                            <div className="typewriter-container">
                                <Typewriter
                                    options={{
                                        strings: [
                                            'Full-Stack Developer',
                                            'React Developer',
                                            'Node.js Developer',
                                            'Problem Solver',
                                            'Creative Thinker'
                                        ],
                                        autoStart: true,
                                        loop: true,
                                        delay: 80,
                                        deleteSpeed: 40,
                                        pauseFor: 1500,
                                        cursor: '|',
                                        cursorClassName: 'cursor'
                                    }}
                                />
                            </div>
                            <p className="hero-subtitle">
                                Crafting digital experiences through code and storytelling
                            </p>
                            <div className="hero-description">
                                <p>
                                    Passionate about creating innovative solutions that make a difference.
                                </p>
                            </div>
                        </div>
                        <div className="hero-actions">
                            <button className="cta-button primary">
                                <span>View My Work</span>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </button>
                            <button className="cta-button secondary">
                                <span>Get In Touch</span>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 8L10.89 4.26C11.2187 4.10222 11.5817 4.10222 11.91 4.26L19.8 8M21 8V16C21 16.5304 20.7893 17.0391 20.4142 17.4142C20.0391 17.7893 19.5304 18 19 18H5C4.46957 18 3.96086 17.7893 3.58579 17.4142C3.21071 17.0391 3 16.5304 3 16V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-image-container">
                            <div className="hero-image-placeholder">
                                <div className="hero-icon">👨‍💻</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-scroll-indicator">
                    <div className="scroll-mouse">
                        <div className="scroll-wheel"></div>
                    </div>
                    <span>Scroll Down</span>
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
                                    <span className="stat-number">2+</span>
                                    <span className="stat-label">Years Experience</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">{blogs.length}+</span>
                                    <span className="stat-label">Projects Completed</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">10+</span>
                                    <span className="stat-label">Technologies Mastered</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">50+</span>
                                    <span className="stat-label">Commits This Year</span>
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

                    <ProjectsSwiper projects={blogs} />
                </div>
            </section>

            {/* Contact Section */}
            <section className="contact-section" id="contact">
                <div className="section-container">
                    <div className="section-header">
                        <h2 className="section-title">Get In Touch</h2>
                        <div className="section-divider"></div>
                        <p className="section-subtitle">
                            Let's build something amazing together
                        </p>
                    </div>
                    <div className="contact-content">
                        <div className="contact-left">
                            <div className="contact-form-container">
                                <h3>Send me a message</h3>
                                <form className="contact-form">
                                    <div className="form-group">
                                        <label htmlFor="name">Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="Your full name"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="your.email@example.com"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="message">Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder="Tell me about your project..."
                                            rows="5"
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="submit-btn">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" fill="currentColor"/>
                                        </svg>
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="contact-right">
                            <div className="contact-methods">
                                <h3>Connect with me</h3>
                                <div className="contact-buttons">
                                    <a href="https://linkedin.com/in/yourprofile" className="contact-method linkedin" target="_blank" rel="noopener noreferrer">
                                        <div className="method-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                            </svg>
                                        </div>
                                        <div className="method-content">
                                            <span className="method-title">LinkedIn</span>
                                            <span className="method-subtitle">Let's connect professionally</span>
                                        </div>
                                    </a>

                                    <a href="https://discord.gg/yourserver" className="contact-method discord" target="_blank" rel="noopener noreferrer">
                                        <div className="method-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
                                            </svg>
                                        </div>
                                        <div className="method-content">
                                            <span className="method-title">Discord</span>
                                            <span className="method-subtitle">Chat with me directly</span>
                                        </div>
                                    </a>

                                    <a href="tel:+1234567890" className="contact-method call">
                                        <div className="method-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" fill="currentColor"/>
                                            </svg>
                                        </div>
                                        <div className="method-content">
                                            <span className="method-title">Let's Talk</span>
                                            <span className="method-subtitle">Schedule a call</span>
                                        </div>
                                    </a>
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