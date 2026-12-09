import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Comidas() {
    const [comidas, setComidas] = useState([]);
    const token = localStorage.getItem("token");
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

    function irCrear() {
        navigate("/comidas/nuevo");
    }

    function verDetalle(id) {
        navigate("/comidas/" + id);
    }

    function actualizar(id) {
        navigate("/comidas/editar/" + id);
    }

    async function eliminar(id) {
        let respuesta = await fetch("http://localhost:3000/api/comidas/" + id, {
            method: "DELETE",
            headers: {
                Authorization: "Bearer " + token
            }
        });
        let datos = await respuesta.json();
        alert(datos.mensaje || "Comida eliminada");
        traerDatos();
    }

    return (
        <div>
            <h1>Listado de Comidas</h1>
            {token && (
                <div>
                    <button onClick={irCrear}>+ Nueva Comida</button>
                </div>
            )}
            <table>
                <thead>
                    <tr>
                        <th>imagen</th>
                        <th>nombre</th>
                        <th>categoría</th>
                        <th>precio</th>
                        <th>estado</th>
                        <th>acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {comidas.map((index) => (
                        <tr key={index.id}>
                            <td>
                                <img
                                    src={index.imagen || "https://placeholder.com"}
                                    alt={index.nombre}
                                    width="50"
                                    height="50"
                                />
                            </td>
                            <td>{index.nombre}</td>
                            <td>{index.categoria || "General"}</td>
                            <td>${Number(index.precio).toFixed(2)}</td>
                            <td>{index.disponible ? "Disponible" : "Agotado"}</td>
                            <td>
                                <button onClick={() => verDetalle(index.id)}>ver</button>
                                {token && (
                                    <>
                                        <button onClick={() => actualizar(index.id)}>actualizar</button>
                                        <button onClick={() => eliminar(index.id)}>eliminar</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Comidas;
