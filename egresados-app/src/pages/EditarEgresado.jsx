import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function EditarEgresado() {
  const { id } = useParams();

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>Editar Egresado {id}</h2>
      </div>
    </>
  );
}

export default EditarEgresado;