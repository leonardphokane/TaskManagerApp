import React, { useState, useEffect } from 'react';
import API from '../api';
import './Profile.css'; // 👈 Styling file

export default function Profile() {
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    avatar: ''
  });

  const [loading, setLoading] = useState(true);

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get('/auth/me');
        setProfile(data);
      } catch (err) {
        console.error('Error fetching profile:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.put('/auth/me', profile);
      setProfile(data);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Error updating profile:', err.message);
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <h2>Your Profile</h2>
      <form className="profile-form" onSubmit={handleUpdate}>
        <input
          name="username"
          placeholder="Username"
          value={profile.username}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleChange}
        />
        <input
          name="avatar"
          placeholder="Avatar URL"
          value={profile.avatar}
          onChange={handleChange}
        />
        {profile.avatar && (
          <img
            src={profile.avatar}
            alt="Avatar"
            className="profile-avatar"
          />
        )}
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
}
