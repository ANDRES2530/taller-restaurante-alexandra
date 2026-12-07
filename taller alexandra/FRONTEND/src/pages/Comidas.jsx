import { useState, useEffect } from 'react';
import { Container, Card, Table, Button, Badge, Alert, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Comidas = () => {
  const [comidas, setComidas] = useState([]);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  const cargarComidas = () => {
    fetch('http://localhost:3000/api/comidas')
      .then((res) => res.json())
      .then((data) => setComidas(data.respuestas || data || []))
      .catch(() => setError('Error al obtener el listado de comidas'));
  };

  useEffect(() => {
    cargarComidas();
  }, []);

  const eliminarComida = async (id) => {
    if (!window.confirm('¿Deseas eliminar esta comida?')) return;
    setMensaje(null);
    setError(null);

    try {
      const res = await fetch(`http://localhost:3000/api/comidas/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.mensaje || 'No tienes permiso para eliminar esta comida');
        return;
      }

      setMensaje('Comida eliminada exitosamente');
      cargarComidas();
    } catch {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <Container>
      <Card className="shadow border-0 rounded-3">
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h3 className="fw-bold mb-0">Listado de Comidas</h3>
            {token && (
              <Button as={Link} to="/comidas/nuevo" variant="danger" className="fw-semibold">
                + Nueva Comida
              </Button>
            )}
          </div>

          {mensaje && <Alert variant="success">{mensaje}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}

          <Table hover responsive className="align-middle mt-3">
            <thead className="table-dark">
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {comidas.map((comida) => (
                <tr key={comida.id}>
                  <td>
                    <Image
                      src={comida.imagen || 'https://placeholder.com'}
                      alt={comida.nombre}
                      rounded
                      width={75}
                      height={55}
                      className="object-fit-cover border"
                    />
                  </td>
                  <td className="fw-semibold">{comida.nombre}</td>
                  <td>{comida.categoria || 'General'}</td>
                  <td className="fw-bold text-danger">${Number(comida.precio).toFixed(2)}</td>
                  <td>
                    <Badge bg={comida.disponible ? 'success' : 'secondary'}>
                      {comida.disponible ? 'Disponible' : 'Agotado'}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button as={Link} to={`/comidas/${comida.id}`} variant="info" size="sm" className="text-white">
                        Ver
                      </Button>
                      {token && (
                        <>
                          <Button as={Link} to={`/comidas/editar/${comida.id}`} variant="warning" size="sm">
                            Editar
                          </Button>
                          <Button variant="danger" size="sm" onClick={() => eliminarComida(comida.id)}>
                            Eliminar
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Comidas;
