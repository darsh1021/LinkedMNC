import React from 'react';
import { Link } from 'react-router-dom';

const PostItem = ({ post, currentUser, onLike, onDelete }) => {
  const isLiked = post.likes.includes(currentUser._id);
  const isAuthor = post.author._id === currentUser._id;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <div className="card">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="d-flex align-items-center gap-2">
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#0a66c2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '16px'
          }}>
            {post.author.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <Link 
              to={`/profile/${post.author._id}`}
              style={{ 
                color: '#0a66c2', 
                textDecoration: 'none',
                fontWeight: '600'
              }}
            >
              {post.author.name}
            </Link>
            <div style={{ fontSize: '14px', color: '#666' }}>
              {formatDate(post.createdAt)}
            </div>
          </div>
        </div>
        
        {isAuthor && (
          <button
            onClick={() => onDelete(post._id)}
            className="btn btn-danger"
            style={{ fontSize: '12px', padding: '4px 8px' }}
          >
            Delete
          </button>
        )}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <p style={{ lineHeight: '1.6', margin: 0 }}>
          {post.text}
        </p>
      </div>

      <div className="d-flex align-items-center gap-3">
        <button
          onClick={() => onLike(post._id)}
          className="btn"
          style={{
            backgroundColor: isLiked ? '#0a66c2' : 'transparent',
            color: isLiked ? 'white' : '#666',
            border: `1px solid ${isLiked ? '#0a66c2' : '#ddd'}`,
            fontSize: '14px',
            padding: '6px 12px'
          }}
        >
          {isLiked ? '✓ Liked' : 'Like'} ({post.likes.length})
        </button>
      </div>
    </div>
  );
};

export default PostItem;
