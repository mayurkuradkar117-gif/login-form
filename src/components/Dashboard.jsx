import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Dashboard({ setLoggedIn }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    city: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (isSuccess) setIsSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd validate and send to an API
    console.log('User Data Submitted:', formData);
    setIsSuccess(true);
    
    // Clear form or redirect as needed
    // For this demo, we'll just show success
  };

  const handleLogout = () => {
    setLoggedIn(false);
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="logout-container">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-card">
        <div className="header">
          <h1>User Profile</h1>
          <p>Please complete your information below</p>
        </div>

        {isSuccess && (
          <div className="success-banner">
            Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <div className="input-wrapper">
                <input
                  type="number"
                  id="phone"
                  name="phone"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <div className="input-wrapper">
                <input
                  type="date"
                  id="dob"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Gender</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={formData.gender === 'male'}
                    onChange={handleChange}
                    required
                  />
                  Male
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={formData.gender === 'female'}
                    onChange={handleChange}
                  />
                  Female
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="gender"
                    value="other"
                    checked={formData.gender === 'other'}
                    onChange={handleChange}
                  />
                  Other
                </label>
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="city">City</label>
              <div className="input-wrapper">
                <select
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select your city</option>
                  <option value="new-york">New York</option>
                  <option value="london">London</option>
                  <option value="tokyo">Tokyo</option>
                  <option value="paris">Paris</option>
                  <option value="mumbai">Mumbai</option>
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="123 Modern St, Glass City"
                value={formData.address}
                onChange={handleChange}
                required
              ></textarea>
            </div>
          </div>

          <button type="submit" className="login-button">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default Dashboard;
