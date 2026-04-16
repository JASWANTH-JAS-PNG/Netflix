import React from "react";
import Navbar from "../components/Navbar";
import MovieRow from "../components/movierow";
import Footer from "../components/Footer";
import { movies } from "../movies/Moviesdata";
import "./moviespage.css";

function MoviesPage() {
    return (
        <div className="movies-page">
            <Navbar />
            <div
                className="movies-hero"
                style={{
                    backgroundImage: `url(https://facts.net/wp-content/uploads/2023/06/31-facts-about-the-movie-dead-poets-society-1687432005.jpg?q=80&w=1920)`,
                }}
            >
                <div className="movies-hero-fade-left" />
                <div className="movies-hero-content">
                    <span className="movies-tag">N FILM</span>
                    <h1 className="movies-hero-title">Avengers: Endgame</h1>
                    <p className="movies-hero-desc">
                        After the devastating events of Infinity War, the Avengers assemble once
                        more to reverse Thanos's actions and restore balance to the universe.
                        The ultimate chapter in the Infinity Saga.
                    </p>
                    <div className="movies-hero-btns">
                        <button className="banner-btn banner-play">&#9654;&nbsp; Play</button>
                        <button className="banner-btn banner-info">&#9432;&nbsp; More Info</button>
                    </div>
                </div>
                <div className="movies-hero-fade-bottom" />
            </div>
            <div className="movies-rows">
                <MovieRow
                    title="Action &amp; Adventure"
                    movies={movies.filter(m => m.genre === "Action")}
                />
                <MovieRow
                    title="Top-Rated Dramas"
                    movies={movies.filter(m => m.genre === "Drama")}
                />
                <MovieRow
                    title="Crime Masterpieces"
                    movies={movies.filter(m => m.genre === "Crime")}
                />
                <MovieRow
                    title="Sci-Fi &amp; Mind-Bending"
                    movies={movies.filter(m => m.genre === "Sci-Fi")}
                />
                <MovieRow
                    title="Thrillers &amp; Horror"
                    movies={movies.filter(m => m.genre === "Thriller" || m.genre === "Horror")}
                />
                <MovieRow
                    title="Award Winners"
                    movies={movies.filter(m => m.rating >= 8.7)}
                />
                <MovieRow
                    title="All Movies"
                    movies={movies}
                />
            </div>
            <Footer />
        </div>
    );
}

export default MoviesPage;