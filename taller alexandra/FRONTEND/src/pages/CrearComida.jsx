import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CrearComida() {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [categoria, setCategoria] = useState("");
    const [imagen, setImagen] = useState("");
    const [disponible, setDisponible] = useState(true);
    const navigate = useNavigate();

    async function guardar() {
        const token = localStorage.getItem("token");
        let respuesta = await fetch("http://localhost:3000/api/comidas", {
            method: "POST",
            headers: {
                "content-type": "application/json",
                Authorization: "Bearer " + token
            },
            body: JSON.stringify({
                nombre: nombre,
                descripcion: descripcion,
                precio: parseFloat(precio),
                categoria: categoria,
                imagen: imagen,
                disponible: disponible
            })
        });
        let datos = await respuesta.json();
        alert(datos.mensaje || "Comida guardada");
        if (respuesta.ok) {
            navigate("/comidas");
        }
    }

    function cancelar() {
        navigate("/comidas");
    }

    return (
        <div>
            <h1>Registrar Nueva Comida</h1>
            <div>
                <input placeholder="escribe nombre" onChange={(e) => setNombre(e.target.value)} />
                <input placeholder="escribe descripción" onChange={(e) => setDescripcion(e.target.value)} />
                <input type="number" step="0.01" placeholder="escribe precio" onChange={(e) => setPrecio(e.target.value)} />
                <input placeholder="escribe categoría" onChange={(e) => setCategoria(e.target.value)} />
                <input placeholder="escribe URL de la imagen" onChange={(e) => setImagen(e.target.value)} />
                <label>
                    <input
                        type="checkbox"
                        checked={disponible}
                        onChange={(e) => setDisponible(e.target.checked)}
                    />
                    Disponible
                </label>
                <button onClick={guardar}>guardar</button>
                <button onClick={cancelar}>cancelar</button>
            </div>
            {imagen && (
                <div>
                    <p>Vista previa:</p>
                    <img src={imagen} alt="Vista previa" width="150" />
                </div>
            )}
        </div>
    );
}
export default CrearComida;
