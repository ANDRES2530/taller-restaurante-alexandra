import { Container, Card, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  const token = localStorage.getItem('token');

  return (
    <Container className="mt-4">
      <Card bg="dark" text="white" className="border-0 shadow overflow-hidden rounded-4">
        <Row className="g-0 align-items-center">
          <Col md={7} className="p-5">
            <h1 className="fw-bold mb-3">Sistema de Gestión de Comidas</h1>
            <p className="lead text-light mb-4">
              Explora nuestro menú actualizado o inicia sesión para registrar, editar y administrar tus platos.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Button as={Link} to="/comidas" variant="warning" className="fw-bold px-4">
                Ver Comidas
              </Button>
              {!token && (
                <Button as={Link} to="/login" variant="outline-light" className="px-4">
                  Iniciar Sesión
                </Button>
              )}
            </div>
          </Col>
          <Col md={5}>
            <Card.Img
              src=""
              alt="Platos del restaurante"
              className="h-100 w-100 object-fit-cover"
            />
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default Home;
