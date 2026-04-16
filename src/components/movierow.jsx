import React from "react";
import "./Movierow.css";

function MovieRow({ title, movies = [] }) {
    return (
        <div className="movie-row">
            <h2 className="movie-row-title">{title}</h2>
            <div className="movie-row-cards">
                {movies.map((movie) => (
                    <div key={movie.id} className="movie-card">
                        <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            className="movie-poster"
                            loading="lazy"
                            onError={(e) => {
                                e.target.src = `https://picsum.photos/seed/${movie.id}/300/170`;
                            }}
                        />
                        <div className="movie-card-overlay">
                            <p className="movie-card-title">{movie.title}</p>
                            <div className="movie-card-meta">
                                <span className="match-score">97% Match</span>
                                <span className="meta-pill">{movie.releaseYear}</span>
                                <span className="meta-pill">{movie.genre}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MovieRow;

