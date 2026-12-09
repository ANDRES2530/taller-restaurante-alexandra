import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const navigate = useNavigate();

    async function ingresar() {
        let respuesta = await fetch("http://localhost:3000/api/login", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                correo: correo,
                contrasena: contrasena
            })
        });
        let datos = await respuesta.json();
        if (!respuesta.ok) {
            alert(datos.mensaje || "Credenciales incorrectas");
            return;
        }
        localStorage.setItem("token", datos.token);
        localStorage.setItem("usuario", datos.Usuario || correo);
        navigate("/comidas");
    }

    function irRegistro() {
        navigate("/register");
    }

    return (
        <div>
            <h1>Iniciar Sesión</h1>
            <div>
                <input type="email" placeholder="escribe tu correo" onChange={(e) => setCorreo(e.target.value)} />
                <input type="password" placeholder="escribe tu contraseña" onChange={(e) => setContrasena(e.target.value)} />
                <button onClick={ingresar}>ingresar</button>
            </div>
            <div>
                <p>¿No tienes cuenta?</p>
                <button onClick={irRegistro}>Regístrate aquí</button>
            </div>
        </div>
    );
}
export default Login;
