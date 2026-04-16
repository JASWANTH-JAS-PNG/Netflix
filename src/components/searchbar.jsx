import React from "react";
import "./searchbar.css";



function Searchbar() {
    return (
        <div className="searchbar">
            <input type="text" placeholder="Search movies..." className="search-input" />
            <button className="search-button">Search</button>
        </div>
    );
}
export default Searchbar;
