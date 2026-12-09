import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function DetalleComida() {
    const { id } = useParams();
    const [comida, setComida] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        traerDatos();
    }, []);

    async function traerDatos() {
        let respuesta = await fetch("http://localhost:3000/api/comidas/" + id);
        let datos = await respuesta.json();
        console.log(datos);
        setComida(datos.respuesta || datos);
    }

    function volver() {
        navigate("/comidas");
    }

    if (!comida) {
        return <p>Cargando información del plato...</p>;
    }

    return (
        <div>
            <h1>{comida.nombre}</h1>
            <p>Estado: {comida.disponible ? "Disponible" : "Agotado"}</p>
            <p>Categoría: {comida.categoria || "General"}</p>
            <p>Descripción: {comida.descripcion || "Sin descripción adicional."}</p>
            <p>Precio: ${Number(comida.precio).toFixed(2)}</p>
            <img
                src={comida.imagen || "https://placeholder.com"}
                alt={comida.nombre}
                width="200"
            />
            <div>
                <button onClick={volver}>Volver al listado</button>
            </div>
        </div>
    );
}
export default DetalleComida;
