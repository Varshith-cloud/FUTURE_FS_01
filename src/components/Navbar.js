import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h1 className="logo">PORTFOLIO</h1>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Education</li>
        <li>Skills</li>
        <li>Projects</li>
        <li>Certificates</li>
        <li>Contact</li>
      </ul>

    </nav>
  );
}

export default Navbar;