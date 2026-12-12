import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3>ShopSphere</h3>
          <p>Simple and reliable online shopping built with the MERN stack.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/admin">Admin</Link>
        </div>

        <p className="footer-copy">
          &copy; {currentYear} ShopSphere. College Semester 3 Project.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
