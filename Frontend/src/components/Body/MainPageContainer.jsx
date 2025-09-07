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
                    <p>Loading amazing content...</p>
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
            <div className="hero-section">
                <h1 className="hero-title">Discover Amazing Stories</h1>
                <p className="hero-subtitle">
                    Explore a collection of thoughtfully crafted articles and insights
                </p>
            </div>
            
            <div className="blogs-section">
                <div className="blogs-header">
                    <h2>Latest Articles</h2>
                    <div className="blogs-count">{blogs.length} posts</div>
                </div>
                
                <div className="blogs-grid">
                    {blogs.length === 0 ? (
                        <div className="empty-state">
                            <h3>No posts yet</h3>
                            <p>Be the first to share your story!</p>
                        </div>
                    ) : (
                        blogs.map((blog) => (
                            <BlogCard key={blog._id} blog={blog} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default MainPageContainer;