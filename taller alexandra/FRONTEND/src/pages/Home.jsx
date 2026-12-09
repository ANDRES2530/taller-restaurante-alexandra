import { useNavigate } from "react-router-dom";

function Home() {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    function verComidas() {
        navigate("/comidas");
    }

    function irLogin() {
        navigate("/login");
    }

    return (
        <div>
            <h1>Sistema de Gestión de Comidas</h1>
            <p>Explora nuestro menú actualizado o inicia sesión para registrar, editar y administrar tus platos.</p>
            <div>
                <button onClick={verComidas}>Ver Comidas</button>
                {!token && (
                    <button onClick={irLogin}>Iniciar Sesión</button>
                )}
            </div>
            <img
                src="https://template.canva.com/EAF9b0hoPBE/2/0/1131w-Chz14uZvuZo.jpg"
                alt="Platos del restaurante"
                width="300"
            />
        </div>
    );
}
export default Home;
