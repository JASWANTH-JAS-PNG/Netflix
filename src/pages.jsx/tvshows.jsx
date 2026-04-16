import React from "react";
import Navbar from "../components/Navbar";
import MovieRow from "../components/movierow";
import Footer from "../components/Footer";
import { tvShows } from "../movies/TvShowsData";
import "./tvshows.css";

function TVShows() {
    return (
        <div className="tvshows-page">
            <Navbar />
           
            <div
                className="tvshows-hero"
                style={{
                    backgroundImage: `url(https://comicbook.com/wp-content/uploads/sites/4/2025/12/Stranger-Things-Season-5-Logo-Poster.jpg?resize=2000,1125)`,
                }}
            >
                <div className="tvshows-hero-fade-left" />
                <div className="tvshows-hero-content">
                    <span className="tvshows-tag">N SERIES</span>
                    <h1 className="tvshows-hero-title">Stranger Things</h1>
                    <p className="tvshows-hero-desc">
                        In a small town where everyone knows everyone, a peculiar incident starts
                        a chain of events that leads to the disappearance of a child — and
                        exposes a government conspiracy and otherworldly forces.     
                    </p>
                    <div className="tvshows-hero-btns">
                        <button className="banner-btn banner-play">&#9654;&nbsp; Play</button>
                        <button className="banner-btn banner-info">&#9432;&nbsp; More Info</button>
                    </div>
                </div>
                <div className="tvshows-hero-fade-bottom" />
            </div>

           
            <div className="tvshows-rows">
                <MovieRow
                    title="Popular on Netflix"
                    movies={tvShows.slice(0, 6)}
                />
                <MovieRow
                    title="Critically Acclaimed"
                    movies={tvShows.slice(6, 11)}
                />
                <MovieRow
                    title="International Hits"
                    movies={tvShows.filter(s => ["Money Heist", "Dark"].includes(s.title))}
                />
                <MovieRow
                    title="Crime &amp; Thriller"
                    movies={tvShows.filter(s => s.genre === "Crime")}
                />
                <MovieRow
                    title="Sci-Fi &amp; Fantasy"
                    movies={tvShows.filter(s => s.genre === "Sci-Fi" || s.genre === "Fantasy")}
                />
                <MovieRow
                    title="Drama"
                    movies={tvShows.filter(s => s.genre === "Drama")}
                />
            </div>
            <Footer />
        </div>
    );
}

export default TVShows;
