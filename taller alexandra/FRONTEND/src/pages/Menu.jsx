import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Menu = () => {
  const [comidas, setComidas] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/comidas')
      .then((res) => res.json())
      .then((data) => setComidas(data.respuestas || data || []))
      .catch(() => setError('No se pudo cargar el menú'));
  }, []);

  return (
    <Container>
      <h2 className="mb-4">Nuestro Menú</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        {comidas.map((comida) => (
          <Col md={4} key={comida.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              {comida.imagen && (
                <Card.Img
                  variant="top"
                  src={comida.imagen}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title>{comida.nombre}</Card.Title>
                  <Badge bg={comida.disponible ? 'success' : 'secondary'}>
                    {comida.disponible ? 'Disponible' : 'Agotado'}
                  </Badge>
                </div>
                <Card.Subtitle className="mb-2 text-muted">
                  Categoría: {comida.categoria || 'General'}
                </Card.Subtitle>
                <Card.Text className="fw-bold text-primary fs-5 mt-auto">
                  ${Number(comida.precio).toFixed(2)}
                </Card.Text>
                <Button as={Link} to={`/comidas/${comida.id}`} variant="outline-primary">
                  Ver detalle
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Menu;
