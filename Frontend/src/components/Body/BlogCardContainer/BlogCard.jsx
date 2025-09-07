import React from "react";
import "./BlogCard.css";

const BlogCard = ({ blog }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="blog-card">
      <div className="blog-card-image">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt={blog.title} />
        ) : (
          <div className="blog-card-placeholder">
            <div className="placeholder-icon">📝</div>
          </div>
        )}
        <div className="blog-card-overlay">
          <button className="read-more-btn">Read Article</button>
        </div>
      </div>
      
      <div className="blog-card-content">
        <div className="blog-card-meta">
          <span className="blog-date">{formatDate(blog.createdAt)}</span>
          <div className="blog-stats">
            <span className="blog-impressions">
              👁 {blog.impressions || 0}
            </span>
          </div>
        </div>
        
        <h3 className="blog-card-title">
          {blog.title || 'Untitled Post'}
        </h3>
        
        <p className="blog-card-excerpt">
          {truncateText(blog.text)}
        </p>
        
        <div className="blog-card-footer">
          <div className="blog-author">
            <div className="author-avatar">
              {blog.createdBY ? blog.createdBY.charAt(0).toUpperCase() : 'A'}
            </div>
            <span className="author-name">
              {blog.createdBY || 'Anonymous'}
            </span>
          </div>
          
          <div className="blog-card-actions">
            <button className="action-btn like-btn" title="Like">
              ❤️
            </button>
            <button className="action-btn share-btn" title="Share">
              🔗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;