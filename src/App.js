import React from "react";
import { Routes, Route } from "react-router-dom";
import { Navbar, Container, Nav, Row, Col } from "react-bootstrap";
import movies from "./movies";
import MovieCard from "./MovieCard";
import MovieDetails from "./MovieDetails";

function App() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="/">Movie App</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Routes>
          {/* Home page */}
          <Route
            path="/"
            element={
              <Row>
                {movies.map((movie) => (
                  <Col md={4} key={movie.id}>
                    <MovieCard movie={movie} />
                  </Col>
                ))}
              </Row>
            }
          />

          {/* Details page */}
          <Route path="/movies/:id" element={<MovieDetails />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
