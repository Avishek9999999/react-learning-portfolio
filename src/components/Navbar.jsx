import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Home
      </NavLink>

      {" | "}

      <NavLink
        to="/profile"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Profile
      </NavLink>

      {" | "}

      <NavLink
        to="/skills"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Skills
      </NavLink>

      {" | "}

      <NavLink
        to="/concepts"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Concepts
      </NavLink>

      {" | "}

      <NavLink
        to="/users"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Users
      </NavLink>

      {" | "}

      <NavLink
        to="/notes"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Notes
      </NavLink>
    </nav>
  );
}

export default Navbar;