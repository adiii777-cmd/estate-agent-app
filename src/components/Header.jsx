import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="mainHeader">
      <div className="headerInner">
        {/* Logo → Home */}
        <Link to="/" className="logoLink">
          <h1 className="logoText">Estate Agent</h1>
        </Link>

        {/* Navigation */}
        <nav className="mainNav">
          <NavLink to="/" end className="navLink">
            Home
          </NavLink>
          <NavLink to="/properties" className="navLink">
            Properties
          </NavLink>
          <NavLink to="/about" className="navLink">
            About
          </NavLink>
          <NavLink to="/services" className="navLink">
            Services
          </NavLink>
          <NavLink to="/contact" className="navLink">
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
