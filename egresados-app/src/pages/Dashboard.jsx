import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Dashboard() {
  const navigate = useNavigate();

  const dataEmpleo = {
    labels: ["Con empleo", "Sin empleo"],
    datasets: [
      {
        data: [80, 40],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  };

  const dataCarreras = {
    labels: ["Sistemas Computacionales", "Industrial", "Electrica", "Administración"],
    datasets: [
      {
        data: [50, 30, 20, 20],
        backgroundColor: "#2f6df6",
      },
    ],
  };

  return (
    <div className="main-container">

      {/* 🔝 ENCABEZADO */}
      <div className="header d-flex justify-content-between align-items-center">
        <h4>Control de Egresados - ITSH</h4>

        <button
          className="btn-add"
          onClick={() => navigate("/agregar")}
        >
          + Registrar Egresado
        </button>
      </div>

      {}
      <div className="row">

        {/* PIE */}
        <div className="col-md-6">
          <div className="card card-custom shadow">
            <h6>Situación Laboral</h6>
            <Pie data={dataEmpleo} />
          </div>
        </div>

        {/* BAR */}
        <div className="col-md-6">
          <div className="card card-custom shadow">
            <h6>Egresados por Carrera</h6>
            <Bar data={dataCarreras} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;