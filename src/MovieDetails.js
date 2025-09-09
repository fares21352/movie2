import React from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import movies from "./movies";

function MovieDetails() {
    const { id } = useParams();
    const movie = movies.find((m) => m.id === parseInt(id));

    if (!movie) {
        return <h2>Movie not found</h2>;
    }

    return (
        <Container className="mt-4">
            <h2>{movie.title}</h2>
            <p>{movie.description}</p>
            <div className="ratio ratio-16x9 mb-3">
                <iframe
                    src={movie.trailer}
                    title={movie.title}
                    allowFullScreen
                ></iframe>
            </div>
            <Link to="/">
                <Button variant="secondary">⬅ Back to Home</Button>
            </Link>
        </Container>
    );
}

export default MovieDetails;
