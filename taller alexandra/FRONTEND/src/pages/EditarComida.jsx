import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditarComida() {
    const { id } = useParams();
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [categoria, setCategoria] = useState("");
    const [imagen, setImagen] = useState("");
    const [disponible, setDisponible] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        traerDatos();
    }, []);

    async function traerDatos() {
        let respuesta = await fetch("http://localhost:3000/api/comidas/" + id);
        let datos = await respuesta.json();
        const item = datos.respuesta || datos;
        setNombre(item.nombre || "");
        setDescripcion(item.descripcion || "");
        setPrecio(item.precio || "");
        setCategoria(item.categoria || "");
        setImagen(item.imagen || "");
        setDisponible(item.disponible);
    }

    async function actualizar() {
        const token = localStorage.getItem("token");
        let respuesta = await fetch("http://localhost:3000/api/comidas/" + id, {
            method: "PUT",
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
        alert(datos.mensaje || "Comida actualizada");
        if (respuesta.ok) {
            navigate("/comidas");
        }
    }

    function cancelar() {
        navigate("/comidas");
    }

    return (
        <div>
            <h1>Editar Comida</h1>
            <div>
                <input value={nombre} placeholder="escribe nombre" onChange={(e) => setNombre(e.target.value)} />
                <input value={descripcion} placeholder="escribe descripción" onChange={(e) => setDescripcion(e.target.value)} />
                <input type="number" step="0.01" value={precio} placeholder="escribe precio" onChange={(e) => setPrecio(e.target.value)} />
                <input value={categoria} placeholder="escribe categoría" onChange={(e) => setCategoria(e.target.value)} />
                <input value={imagen} placeholder="escribe URL de la imagen" onChange={(e) => setImagen(e.target.value)} />
                <label>
                    <input
                        type="checkbox"
                        checked={disponible}
                        onChange={(e) => setDisponible(e.target.checked)}
                    />
                    Disponible
                </label>
                <button onClick={actualizar}>actualizar</button>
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
export default EditarComida;
