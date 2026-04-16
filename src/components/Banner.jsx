import React from "react";
import "./Banner.css";

function Banner() {
    return (
        <div
            className="banner"
            style={{
                backgroundImage: `url(https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1920)`
            }}
        >
            <div className="banner-fade-left" />
            <div className="banner-content">
                <h1 className="banner-title">Stranger Things</h1>
                <p className="banner-description">
                    When a young boy disappears, his mother, a police chief and his friends
                    must confront terrifying supernatural forces in order to get him back.
                </p>
                <div className="banner-buttons">
                    <button className="banner-btn banner-play">&#9654;&nbsp; Play</button>
                    <button className="banner-btn banner-info">&#9432;&nbsp; More Info</button>
                </div>
            </div>
            <div className="banner-fade-bottom" />
        </div>
    );
}

export default Banner;

