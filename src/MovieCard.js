import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    return (
        <Card className="mb-4">
            <Card.Img variant="top" src={movie.image} />
            <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Text>{movie.description.substring(0, 50)}...</Card.Text>
                <Link to={`/movies/${movie.id}`}>
                    <Button variant="primary">See Details</Button>
                </Link>
            </Card.Body>
        </Card>
    );
}

export default MovieCard;
