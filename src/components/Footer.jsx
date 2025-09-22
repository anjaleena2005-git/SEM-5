import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Sujit Enterprises</h3>
        <p>All Types of Painting & P.O.P Work | Navi Mumbai</p>

        <div className="footer-contact">
          <p>Registered Office: 201, 2nd Floor, Anandi Residency, Vichumbe Village, Taluka Panvel - 410218</p>
          <p>Phone: 98333 89826 | 9930879055</p>
          <p>Email: info@sujitenterprises.com</p>
        </div>

        <div className="footer-social">
          <a href="#" target="_blank">Facebook</a>
          <a href="#" target="_blank">Instagram</a>
          <a href="#" target="_blank">LinkedIn</a>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Sujit Enterprises. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
