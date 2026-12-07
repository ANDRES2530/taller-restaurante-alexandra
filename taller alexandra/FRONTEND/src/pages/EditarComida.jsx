import { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Form, Button, Alert, Image } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';

const EditarComida = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [categoria, setCategoria] = useState('');
  const [imagen, setImagen] = useState('');
  const [disponible, setDisponible] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/comidas/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const item = data.respuesta || data;
        setNombre(item.nombre || '');
        setDescripcion(item.descripcion || '');
        setPrecio(item.precio || '');
        setCategoria(item.categoria || '');
        setImagen(item.imagen || '');
        setDisponible(item.disponible);
      })
      .catch(() => setError('Error al cargar los datos de la comida'));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3000/api/comidas/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          nombre,
          descripcion,
          precio: parseFloat(precio),
          categoria,
          imagen,
          disponible
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.mensaje || 'No tienes permiso para editar esta comida');
        return;
      }

      navigate('/comidas');
    } catch {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col lg={9}>
          <Card className="shadow border-0 rounded-3 p-4">
            <h3 className="fw-bold mb-4">Editar Comida</h3>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Row className="g-4">
                <Col md={7}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Nombre</Form.Label>
                    <Form.Control type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Descripción</Form.Label>
                    <Form.Control as="textarea" rows={2} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Precio</Form.Label>
                        <Form.Control type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Categoría</Form.Label>
                        <Form.Control type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">URL de la imagen</Form.Label>
                    <Form.Control type="text" value={imagen} onChange={(e) => setImagen(e.target.value)} />
                  </Form.Group>

                  <Form.Check
                    type="checkbox"
                    label="Disponible"
                    checked={disponible}
                    onChange={(e) => setDisponible(e.target.checked)}
                  />
                </Col>

                <Col md={5} className="d-flex flex-column justify-content-center">
                  <p className="fw-semibold text-muted small mb-2">Vista previa de la imagen:</p>
                  <div className="border rounded-3 bg-light p-3 text-center">
                    {imagen ? (
                      <Image src={imagen} alt="Vista previa" fluid rounded />
                    ) : (
                      <span className="text-muted">Sin imagen</span>
                    )}
                  </div>
                </Col>
              </Row>

              <div className="d-flex gap-2 mt-4">
                <Button type="submit" variant="warning" className="fw-bold">Actualizar Comida</Button>
                <Button as={Link} to="/comidas" variant="secondary">Cancelar</Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default EditarComida;
