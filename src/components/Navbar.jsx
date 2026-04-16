import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 68);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`navbar${scrolled ? " navbar-scrolled" : ""}`}>
            <div className="navbar-left">
                <div className="netflix-logo" onClick={() => navigate("/")}>
                    NETFLIX
                </div>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/tv-shows">TV Shows</Link></li>
                    <li><Link to="/movies">Movies</Link></li>
                    <li><Link to="/new-and-trending">New &amp; Popular</Link></li>
                    <li><Link to="/my-list">My List</Link></li>
                </ul>
            </div>
            <div className="navbar-right">
                <div className={`search-box${searchOpen ? " open" : ""}`}>
                    <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 24 24">
                            <path d="M10 2a8 8 0 1 0 4.906 14.32l4.387 4.387 1.414-1.414-4.387-4.387A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12A6 6 0 0 1 10 4z"/>
                        </svg>
                    </button>
                    {searchOpen && (
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Titles, people, genres"
                            className="search-input-nav"
                            autoFocus
                        />
                    )}
                </div>
                <span className="nav-label">Kids</span>
                <div className="avatar" onClick={() => navigate("/login")}>
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                        alt="Profile"
                    />
                    <span className="avatar-caret">&#9660;</span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;