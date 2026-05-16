import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  return (
    <div className="container mt-4">

      {/* BOTONES SUPERIORES */}
      <div className="d-flex justify-content-between mb-4">

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/agregar")}
        >
          Regresar
        </button>

        <button
          className="btn btn-danger"
          onClick={() => navigate("/")}
        >
          Cerrar sesión
        </button>

        <button
  className="btn btn-primary"
  onClick={() => navigate("/egresados")}
>
  Ver egresados
</button>

      </div>

      <h2 style={{ color: "#0a1f44" }}>
        Dashboard de Egresados
      </h2>

      <p className="text-muted">
        Aquí aparecerán las gráficas y estadísticas.
      </p>

      {/* TARJETAS */}
      <div className="row mt-4">

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>Total Egresados</h5>
            <h2>150</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>Titulados</h5>
            <h2>120</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>Trabajando</h5>
            <h2>95</h2>
          </div>
        </div>

      </div>

      {/* ÁREA DE GRÁFICAS */}
      <div className="card shadow p-4 mt-4">

        <h4>Gráficas</h4>

        <div
          style={{
            height: "300px",
            background: "#f4f4f4",
            borderRadius: "10px"
          }}
          className="d-flex justify-content-center align-items-center"
        >
          Aquí irán las gráficas
        </div>

      </div>

    </div>
  );
}

export default Dashboard;