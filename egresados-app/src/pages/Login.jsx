import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center login-container">
      
      <div className="login-card shadow">

        <div className="logo">ITSH</div>

        <h4 className="mt-3" style={{ color: "#0a1f44" }}>
          Sistema de Control de Egresados
        </h4>

        <p style={{ color: "#555" }}>
          Instituto Tecnológico Superior de Huauchinango
        </p>

        <div className="text-start mt-3">

          <label>Usuario</label>
          <input className="form-control input-custom mb-3" />

          <label>Contraseña</label>
          <input type="password" className="form-control input-custom mb-3" />

          <button
            className="btn btn-login w-100"
            onClick={() => navigate("/dashboard")}
          >
            Iniciar Sesión
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;