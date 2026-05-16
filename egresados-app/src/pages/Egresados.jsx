import { useState } from "react";

function Egresados() {

  // ================= DATOS DE EJEMPLO =================
  const [egresados] = useState([
    {
      id: 1,
      nombre: "Juan Pérez",
      carrera: "Ingeniería en Sistemas",
      generacion: "2019-2023",
      telefono: "7761234567"
    },
    {
      id: 2,
      nombre: "María López",
      carrera: "Ingeniería Industrial",
      generacion: "2018-2022",
      telefono: "7769876543"
    },
    {
      id: 3,
      nombre: "Carlos Hernández",
      carrera: "Ingeniería en Sistemas",
      generacion: "2019-2023",
      telefono: "7764567890"
    }
  ]);

  // ================= ESTADOS =================
  const [busqueda, setBusqueda] = useState("");
  const [filtroGeneracion, setFiltroGeneracion] = useState("");

  // ================= FILTRO =================
  const egresadosFiltrados = egresados.filter((egresado) => {

    const coincideNombre = egresado.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideGeneracion =
      filtroGeneracion === "" ||
      egresado.generacion === filtroGeneracion;

    return coincideNombre && coincideGeneracion;
  });

  return (
    <div className="container mt-4">

      <h2 style={{ color: "#0a1f44" }}>
        Lista de Egresados
      </h2>

      {/* ================= FILTROS ================= */}
      <div className="row mt-4">

        {/* BUSCADOR */}
        <div className="col-md-6">
          <label>Buscar egresado</label>

          <input
            type="text"
            className="form-control"
            placeholder="Escribe el nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {/* FILTRO GENERACIÓN */}
        <div className="col-md-6">
          <label>Filtrar por generación</label>

          <select
            className="form-control"
            value={filtroGeneracion}
            onChange={(e) => setFiltroGeneracion(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="2018-2022">2018-2022</option>
            <option value="2019-2023">2019-2023</option>
          </select>
        </div>

      </div>

      {/* ================= TABLA ================= */}
      <div className="table-responsive mt-4">

        <table className="table table-bordered table-hover">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Carrera</th>
              <th>Generación</th>
              <th>Teléfono</th>
            </tr>
          </thead>

          <tbody>

            {egresadosFiltrados.length > 0 ? (

              egresadosFiltrados.map((egresado) => (
                <tr key={egresado.id}>
                  <td>{egresado.id}</td>
                  <td>{egresado.nombre}</td>
                  <td>{egresado.carrera}</td>
                  <td>{egresado.generacion}</td>
                  <td>{egresado.telefono}</td>
                </tr>
              ))

            ) : (

              <tr>
                <td colSpan="5" className="text-center">
                  No se encontraron egresados
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Egresados;