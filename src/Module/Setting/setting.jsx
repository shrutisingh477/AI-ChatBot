import React, { useState } from "react";
import './style.css';

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@gmail.com",
    phone: "9876543210",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    updates: true,
  });

  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem("adminProfile", JSON.stringify(profile));
    setMessage("Settings saved successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  return (
    <div
      // style={{
      //   minHeight: "100vh",
      //   padding: "30px",
      //   backgroundColor: darkMode ? "#1e1e1e" : "#f5f6fa",
      //   color: darkMode ? "#fff" : "#222",
      // }}
    >
      <h1>Settings</h1>
      <p>Manage your admin account and dashboard preferences.</p>

      {message && (
        <div
          style={{
            backgroundColor: "#d4edda",
            color: "#155724",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "20px",
          }}
        >
          {message}
        </div>
      )}

      {/* Profile Settings */}
      <div className="settings-card">
        <h2>Profile Settings</h2>

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleProfileChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleProfileChange}
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          value={profile.phone}
          onChange={handleProfileChange}
        />
      </div>

      {/* Notification Settings */}
      <div className="settings-card">
        <h2>Notifications</h2>

        <label className="checkbox">
          <input
            type="checkbox"
            name="email"
            checked={notifications.email}
            onChange={handleNotificationChange}
          />
          Email Notifications
        </label>

        <label className="checkbox">
          <input
            type="checkbox"
            name="push"
            checked={notifications.push}
            onChange={handleNotificationChange}
          />
          Push Notifications
        </label>

        <label className="checkbox">
          <input
            type="checkbox"
            name="updates"
            checked={notifications.updates}
            onChange={handleNotificationChange}
          />
          System Updates
        </label>
      </div>

      {/* Appearance */}
      <div className="settings-card">
        <h2>Appearance</h2>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
          />
          Dark Mode
        </label>
      </div>

    

      <button onClick={handleSave} className="save-btn">
        Save Changes
      </button>
    </div>
  );
};

export default Settings;