import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ZWIP</h3>
            <p>Transforming global finance through innovation and cutting-edge technology.</p>
          </div>
          <div className="footer-section">
            <h4>Products</h4>
            <a href="#">ZWIP Wireless</a>
            <a href="#">ZWIP Express</a>
            <a href="#">Business Solutions</a>
            <a href="#">Personal Banking</a>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Security</a>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">API Documentation</a>
            <a href="#">System Status</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 ZWIP Financial Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
