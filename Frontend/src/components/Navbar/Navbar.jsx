
import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const scrollToSection = (sectionId) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
		setIsMenuOpen(false);
	};

	return (
		<nav className="navbar">
			<div className="navbar-logo" onClick={() => scrollToSection('hero')}>
				Portfolio
			</div>

			<div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
				<button
					className="nav-link"
					onClick={() => scrollToSection('hero')}
				>
					Home
				</button>
				<button
					className="nav-link"
					onClick={() => scrollToSection('about')}
				>
					About
				</button>
				<button
					className="nav-link"
					onClick={() => scrollToSection('projects')}
				>
					Projects
				</button>
				<button
					className="nav-link"
					onClick={() => scrollToSection('contact')}
				>
					Contact
				</button>
			</div>

			<div className="navbar-actions">
				<button className="cta-button small">
					Hire Me
				</button>
				<button
					className="menu-toggle"
					onClick={() => setIsMenuOpen(!isMenuOpen)}
					aria-label="Toggle menu"
				>
					<span></span>
					<span></span>
					<span></span>
				</button>
			</div>
		</nav>
	);
};

export default Navbar;
