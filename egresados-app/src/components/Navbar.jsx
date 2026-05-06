import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Egresados</span>

      <div>
        <Link className="btn btn-light me-2" to="/egresados">Lista</Link>
        <Link className="btn btn-success me-2" to="/agregar">Agregar</Link>
      </div>
    </nav>
  );
}

export default Navbar;