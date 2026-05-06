import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Egresados from "./pages/Egresados";
import AgregarEgresado from "./pages/AgregarEgresado";
import EditarEgresado from "./pages/EditarEgresado";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/egresados" element={<Egresados />} />
        <Route path="/agregar" element={<AgregarEgresado />} />
        <Route path="/editar/:id" element={<EditarEgresado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;