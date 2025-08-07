import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import PostItem from './PostItem';

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const userId = id || currentUser._id;
      const response = await axios.get(`/api/users/${userId}/profile`);
      setProfileData(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const response = await axios.put(`/api/posts/${postId}/like`);
      setProfileData(prev => ({
        ...prev,
        posts: prev.posts.map(post => 
          post._id === postId ? response.data : post
        )
      }));
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleDelete = async (postId) => {
    try {
      await axios.delete(`/api/posts/${postId}`);
      setProfileData(prev => ({
        ...prev,
        posts: prev.posts.filter(post => post._id !== postId)
      }));
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center" style={{ marginTop: '50px' }}>
        <div className="LoadingSpinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center" style={{ marginTop: '50px' }}>
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="text-center" style={{ marginTop: '50px' }}>
        <div className="alert alert-danger">Profile not found</div>
      </div>
    );
  }

  const { user, posts } = profileData;
  const isOwnProfile = currentUser._id === user._id;

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto' }}>
      {/* Profile Header */}
      <div className="card">
        <div className="d-flex align-items-center gap-3">
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: '#0a66c2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '32px'
          }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: '0 0 8px 0' }}>{user.name}</h2>
            <p style={{ color: '#666', margin: '0 0 8px 0' }}>{user.email}</p>
            {user.bio && (
              <p style={{ margin: 0, lineHeight: '1.5' }}>{user.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '20px' }}>
          {isOwnProfile ? 'Your Posts' : `${user.name}'s Posts`} ({posts.length})
        </h3>
        
        {posts.length === 0 ? (
          <div className="card text-center">
            <p style={{ color: '#666', margin: '20px 0' }}>
              {isOwnProfile 
                ? "You haven't posted anything yet. Start sharing your thoughts!" 
                : `${user.name} hasn't posted anything yet.`
              }
            </p>
          </div>
        ) : (
          posts.map(post => (
            <PostItem
              key={post._id}
              post={post}
              currentUser={currentUser}
              onLike={handleLike}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;
