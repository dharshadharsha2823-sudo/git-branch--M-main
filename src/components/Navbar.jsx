
function Navbar() {
  return (
    <nav className="navbar">
      <h2>Employee Dashboard</h2>
      <div className="nav-links">
        <a href="#employees">Employees</a>
        <a href="#projects">Projects</a>
        <span>Admin</span>
      </div>
    </nav>
  );
}

export default Navbar;
