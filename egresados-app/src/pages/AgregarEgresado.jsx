import { useNavigate } from "react-router-dom";

function AgregarEgresado() {
  const navigate = useNavigate();
  return (
    <div className="container mt-4 form-container">

      <div className="d-flex justify-content-between mb-4">

  <button
    className="btn btn-secondary"
    onClick={() => navigate("/")}
  >
    Cerrar sesión
  </button>

  <button
    className="btn btn-primary"
    onClick={() => navigate("/dashboard")}
  >
    Mostrar gráficas
  </button>

</div>

      <h4 style={{ color: "#0a1f44" }}>
        Registro de Egresado - ITSH
      </h4>

      {/* ================= DATOS PERSONALES ================= */}
      <h5 className="section-title">Datos Personales</h5>

      <div className="row">
        <div className="col-md-6">
          <label>Nombre completo *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-6">
          <label>Fecha de nacimiento *</label>
          <input type="date" className="form-control input-custom" />
        </div>

        <div className="col-md-6 mt-3">
          <label>CURP *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-3 mt-3">
          <label>Estado civil *</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Soltero</option>
            <option>Casado</option>
          </select>
        </div>

        <div className="col-md-3 mt-3">
          <label>Sexo *</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Masculino</option>
            <option>Femenino</option>
          </select>
        </div>
      </div>

      {/* ================= DOMICILIO ================= */}
      <h5 className="section-title">Domicilio</h5>

      <div className="row">
        <div className="col-md-4">
          <label>Colonia *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4">
          <label>Código Postal</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4">
          <label>Ciudad *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4 mt-3">
          <label>Estado *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4 mt-3">
          <label>Municipio *</label>
          <input className="form-control input-custom" />
        </div>
      </div>

      {/* ================= CONTACTO ================= */}
      <h5 className="section-title">Contacto</h5>

      <div className="row">
        <div className="col-md-4">
          <label>Teléfono casa</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4">
          <label>Teléfono personal *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4">
          <label>Teléfono familiar 1 *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4 mt-3">
          <label>Teléfono familiar 2 *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-8 mt-3">
          <label>Correo electrónico *</label>
          <input className="form-control input-custom" />
        </div>
      </div>

      {/* ================= ACADÉMICO ================= */}
      <h5 className="section-title">Información Académica</h5>

      <div className="row">
        <div className="col-md-4">
          <label>Generación *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4">
          <label>Mes de egreso *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4">
          <label>Año de egreso *</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-4 mt-3">
          <label>Titulado *</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Si</option>
            <option>No</option>
            <option>En proceso</option>
          </select>
        </div>

        <div className="col-md-4 mt-3">
          <label>Fecha de titulación</label>
          <input type="date" className="form-control input-custom" />
        </div>

        <div className="col-md-4 mt-3">
          <label>Posgrado</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Especialidad</option>
            <option>Diplomado</option>
            <option>Maestría</option>
            <option>Doctorado</option>
          </select>
        </div>
      </div>

      {/* ================= ACTIVIDAD ================= */}
      <h5 className="section-title">Situación Actual</h5>

      <div className="row">
        <div className="col-md-6">
          <label>Actividad actual *</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Trabaja</option>
            <option>No trabaja</option>
            <option>Estudia y trabaja</option>
            <option>No estudia ni trabaja</option>
          </select>
        </div>
      </div>

      {/* ================= EMPRESA ================= */}
      <h5 className="section-title">Datos de la Empresa</h5>

      <div className="row">
        <div className="col-md-6">
          <label>Nombre empresa</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-6">
          <label>Puesto</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-6 mt-3">
          <label>Nombre del jefe</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-6 mt-3">
          <label>Teléfono empresa</label>
          <input className="form-control input-custom" />
        </div>

        <div className="col-md-6 mt-3">
          <label>Correo empresa</label>
          <input className="form-control input-custom" />
        </div>
      </div>

      {/* ================= TRABAJO ================= */}
      <h5 className="section-title">Información Laboral</h5>

      <div className="row">
        <div className="col-md-4">
          <label>Antigüedad</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Menos de 1 año</option>
            <option>1 año</option>
            <option>2 años</option>
            <option>3 años</option>
            <option>Más de 3 años</option>
          </select>
        </div>

        <div className="col-md-4">
          <label>Nivel jerárquico</label>
          <select className="form-control input-custom">
            <option>Seleccionar</option>
            <option>Técnico</option>
            <option>Supervisor</option>
            <option>Jefe</option>
            <option>Directivo</option>
          </select>
        </div>

        <div className="col-md-4">
          <label>Salario</label>
          <input className="form-control input-custom" />
        </div>
      </div>

      <button className="btn btn-save mt-4">
        Guardar Egresado
      </button>

    </div>
  );
}

export default AgregarEgresado;