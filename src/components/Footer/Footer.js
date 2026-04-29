import React from "react";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      {/* لو عايزة لوجو، اكتبيه هنا كـ span أو img */}
      <span className="navbar-logo-text">LOGO</span>

      <p>© 2026 Manar Azzam | All Rights Reserved</p>

      <div className="social-icons">
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;
