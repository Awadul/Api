import React from "react";
import "./BlogCard.css";

const BlogCard = ({ blog }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 120) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const getProjectType = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('web') || lowerTitle.includes('app')) return '💻 Web App';
    if (lowerTitle.includes('mobile')) return '📱 Mobile';
    if (lowerTitle.includes('design')) return '🎨 Design';
    if (lowerTitle.includes('api')) return '🔧 API';
    return '🚀 Project';
  };

  return (
    <div className="project-card">
      <div className="project-card-image">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt={blog.title} />
        ) : (
          <div className="project-card-placeholder">
            <div className="placeholder-icon">�</div>
          </div>
        )}
        <div className="project-card-overlay">
          <button className="view-project-btn">View Project</button>
        </div>
      </div>

      <div className="project-card-content">
        <div className="project-card-meta">
          <span className="project-type">{getProjectType(blog.title || '')}</span>
          <span className="project-date">{formatDate(blog.createdAt)}</span>
        </div>

        <h3 className="project-card-title">
          {blog.title || 'Untitled Project'}
        </h3>

        <p className="project-card-description">
          {truncateText(blog.text)}
        </p>

        <div className="project-card-footer">
          <div className="project-author">
            <div className="author-avatar">
              {blog.createdBY ? blog.createdBY.charAt(0).toUpperCase() : 'A'}
            </div>
            <span className="author-name">
              {blog.createdBY || 'Anonymous'}
            </span>
          </div>

          <div className="project-card-actions">
            <button className="action-btn like-btn" title="Like">
              ❤️
            </button>
            <button className="action-btn share-btn" title="Share">
              🔗
            </button>
            <button className="action-btn demo-btn" title="Live Demo">
              🌐
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;