import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Menu() {
    const [comidas, setComidas] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        traerDatos();
    }, []);

    async function traerDatos() {
        let respuesta = await fetch("http://localhost:3000/api/comidas");
        let datos = await respuesta.json();
        console.log(datos);
        setComidas(datos.respuestas || datos || []);
    }

    function verDetalle(id) {
        navigate("/comidas/" + id);
    }

    return (
        <div>
            <h1>Nuestro Menú</h1>
            <div>
                {comidas.map((index) => (
                    <div key={index.id}>
                        {index.imagen && (
                            <img src={index.imagen} alt={index.nombre} width="200" />
                        )}
                        <h3>{index.nombre}</h3>
                        <p>{index.disponible ? "Disponible" : "Agotado"}</p>
                        <p>Categoría: {index.categoria || "General"}</p>
                        <p>Precio: ${Number(index.precio).toFixed(2)}</p>
                        <button onClick={() => verDetalle(index.id)}>Ver detalle</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default Menu;
