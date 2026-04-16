import React from "react";
import { movies } from "./Moviesdata";
import MovieCard from "./MovieCard";
import "./HeroCard.css";

function HeroCard() {
        return (  

        <header>

  <header
      className="hero"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url(${heroMovie.backdrop_path})`,
        backgroundPosition: "center center",
      }}
    >
      <div className="hero-content">
        <h1 className="hero-title">{heroMovie   .title}</h1>
        <p className="hero-description">{heroMovie.overview}</p>
        <div className="hero-buttons">
          <button className="hero-btn play">Play</button>
          <button className="hero-btn mylist">My List</button>
        </div>
      </div>
      <div className="hero-fadeBottom" />
    </header>

        </header>
    );
}
    

export default HeroCard;