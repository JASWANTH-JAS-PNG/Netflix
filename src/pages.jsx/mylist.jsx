import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { movies } from "../movies/Moviesdata";
import { tvShows } from "../movies/TvShowsData";
import "./mylist.css";

const DEFAULT_LIST = [
    movies.find(m => m.title === "Inception"),
    movies.find(m => m.title === "Interstellar"),
    movies.find(m => m.title === "The Dark Knight"),
    tvShows.find(s => s.title === "Stranger Things"),
    tvShows.find(s => s.title === "Breaking Bad"),
    movies.find(m => m.title === "Joker"),
    tvShows.find(s => s.title === "Dark"),
    movies.find(m => m.title === "Parasite"),
].filter(Boolean);

function MyList() {
    const [list, setList] = useState(DEFAULT_LIST);

    const removeFromList = (id) => {
        setList(prev => prev.filter(item => item.id !== id));
    };

    return (
        <div className="mylist-page">
            <Navbar />
            <div className="mylist-content">
                <h1 className="mylist-heading">My List</h1>
                {list.length === 0 ? (
                    <div className="mylist-empty">
                        <p>Your list is empty.</p>
                        <p className="mylist-empty-sub">
                            Browse <a href="/tv-shows">TV Shows</a> or <a href="/movies">Movies</a> to add titles.
                        </p>
                    </div>
                ) : (
                    <div className="mylist-grid">
                        {list.map(item => (
                            <div key={item.id} className="mylist-card">
                                <img
                                    src={item.posterUrl}
                                    alt={item.title}
                                    onError={(e) => {
                                        e.target.src = `https://picsum.photos/seed/${item.id}/300/170`;
                                    }}
                                />
                                <div className="mylist-card-overlay">
                                    <p className="mylist-card-title">{item.title}</p>
                                    <div className="mylist-card-meta">
                                        <span className="mylist-year">{item.releaseYear}</span>
                                        <span className="meta-pill">{item.genre}</span>
                                    </div>
                                    <button
                                        className="mylist-remove-btn"
                                        onClick={() => removeFromList(item.id)}
                                        title="Remove from My List"
                                    >
                                        ✕ Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
}

export default MyList;
