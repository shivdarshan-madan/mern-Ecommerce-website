import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PersonalDetails.css'; // for styling
import { useNavigate } from 'react-router-dom';

const PersonalDetails = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/account/info', {
          headers: { Authorization: `Bearer ${token}` }
        });
  
        const { firstName, lastName, email } = res.data.user;
        setUser((prev) => ({
          ...prev,
          firstName,
          lastName,
          email
        }));
      } catch (err) {
        setMessage('Failed to fetch user details');
      }
    };
  
    fetchUserDetails();
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      console.log("Sending token:", token);
      const res = await axios.put('http://localhost:5000/api/account/update', user, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Shiv failed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your account?')) return;

    try {
      const token = localStorage.getItem('token');
      const res = await axios.delete('http://localhost:5000/api/account/delete', {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(res.data.message);
      localStorage.removeItem('token');
      navigate('/');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="personal-details-container">
      <h2>Personal Details</h2>

      <div className="form-group">
        <label>First Name</label>
        <input name="firstName" value={user.firstName} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input name="lastName" value={user.lastName} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input name="email" type="email" value={user.email} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>New Password</label>
        <input name="password" type="password" value={user.password} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input name="confirmPassword" type="password" value={user.confirmPassword} onChange={handleChange} />
      </div>

      {message && <p className="message">{message}</p>}

      <button className="update-btn" onClick={handleUpdate}>Save Changes</button>
      <button className="delete-btn" onClick={handleDelete}>Delete Account</button>
    </div>
  );
};

export default PersonalDetails;
