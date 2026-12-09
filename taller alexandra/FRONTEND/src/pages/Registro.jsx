import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Registro() {
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const navigate = useNavigate();

    async function registrar() {
        let respuesta = await fetch("http://localhost:3000/api/register", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                nombre: nombre,
                correo: correo,
                contrasena: contrasena
            })
        });
        let datos = await respuesta.json();
        if (!respuesta.ok) {
            alert(datos.mensaje || "Error al registrar usuario");
            return;
        }
        alert(datos.mensaje || "Usuario registrado correctamente");
        navigate("/login");
    }

    function irLogin() {
        navigate("/login");
    }

    return (
        <div>
            <h1>Registro de Usuario</h1>
            <div>
                <input placeholder="escribe nombre" onChange={(e) => setNombre(e.target.value)} />
                <input type="email" placeholder="escribe tu correo" onChange={(e) => setCorreo(e.target.value)} />
                <input type="password" placeholder="escribe tu contraseña" onChange={(e) => setContrasena(e.target.value)} />
                <button onClick={registrar}>registrarse</button>
            </div>
            <div>
                <p>¿Ya tienes cuenta?</p>
                <button onClick={irLogin}>Inicia sesión</button>
            </div>
        </div>
    );
}
export default Registro;
