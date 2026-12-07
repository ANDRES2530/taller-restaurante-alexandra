import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Card, Row, Col, Badge, Button, Alert, Image } from 'react-bootstrap';

const DetalleComida = () => {
  const { id } = useParams();
  const [comida, setComida] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/comidas/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Comida no encontrada');
        return res.json();
      })
      .then((data) => setComida(data.respuesta || data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <Container><Alert variant="danger">{error}</Alert></Container>;
  if (!comida) return <Container><p>Cargando información del plato...</p></Container>;

  return (
    <Container>
      <Row className="justify-content-center">
        <Col lg={9}>
          <Card className="shadow border-0 rounded-3 p-4">
            <Row className="align-items-center g-4">
              <Col md={7}>
                <Badge bg={comida.disponible ? 'success' : 'secondary'} className="mb-2">
                  {comida.disponible ? 'Disponible' : 'Agotado'}
                </Badge>
                <h2 className="fw-bold">{comida.nombre}</h2>
                <p className="text-muted mb-2">
                  <strong>Categoría:</strong> {comida.categoria || 'General'}
                </p>
                <p className="mb-3">{comida.descripcion || 'Sin descripción adicional.'}</p>
                <h4 className="text-danger fw-bold mb-4">
                  Precio: ${Number(comida.precio).toFixed(2)}
                </h4>
                <Button as={Link} to="/comidas" variant="danger">
                  Volver al listado
                </Button>
              </Col>
              <Col md={5} className="text-center">
                <Image
                  src={comida.imagen || 'https://placeholder.com'}
                  alt={comida.nombre}
                  fluid
                  rounded
                  className="border shadow-sm"
                />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DetalleComida;
