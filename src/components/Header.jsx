import './Header.css';
import logo from '/logo.png'; // Make sure logo.png is inside public/

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Sujit Enterprises Logo" />
        <span>Sujit Enterprises</span>
      </div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
