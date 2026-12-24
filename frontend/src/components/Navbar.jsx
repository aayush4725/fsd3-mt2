import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          Campus Complaints
        </NavLink>
        <nav aria-label="Main">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/submit">Submit Complaint</NavLink>
          <NavLink to="/complaints">All Complaints</NavLink>
        </nav>
      </div>
    </header>
  );
}
