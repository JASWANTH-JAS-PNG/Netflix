import React from 'react';
import { trendingData } from '../movies/NewandTrending'; 
import './NewandTrending.css';
import Navbar from "../components/Navbar";
import MovieRow from "../components/movierow";
import Footer from "../components/Footer"; 

const NewAndTrending = () => {
  return (
          <div className="Trending-page">
      
      

        <Navbar />
        
        <div className="Trending-hero"
            style={{
                backgroundImage: `url(https://trecobox.com.br/wp-content/uploads/2022/12/The-Last-of-Us-Serie-da-HBO-com-Pedro-Pascal-e-Bella-Ramsey-ganha-trailer-durante-a-CCXP-2022-1280x709.jpg)`,
            }}
        >
            <div className="Trending-hero-fade-left" />
            <div className="Trending-hero-content">
                <span className="Trending-tag">N SERIES</span>
                <h1 className="Trending-hero-title">The Last of Us</h1>
                <p className="Trending-hero-desc">
                    In a post-apocalyptic world, Joel, a hardened survivor, is tasked with
                    escorting Ellie, a teenager who may hold the key to humanity's survival, across a dangerous landscape filled with infected creatures and hostile survivors.
                </p>
                <div className="Trending-hero-btns">
                    <button className="banner-btn banner-play">&#9654;&nbsp; Play</button>
                    <button className="banner-btn banner-info">&#9432;&nbsp; More Info</button>
                </div>
            </div>
            <div className="Trending-hero-fade-bottom" />
        </div>
            

        <div className="Trending-rows">
            <MovieRow
                title="Trending Now"
                movies={trendingData.slice(0, 6)}
            />
            <MovieRow
                title="New Releases"
                movies={trendingData.slice(6, 12)}
            />
            <MovieRow
                title="Top Rated"
                movies={trendingData.slice(12, 18)} 
            />
            <MovieRow
                title="Action &amp; Adventure"
                movies={trendingData.filter(m => m.genre === "Action")}
            />
            <MovieRow
                title="Drama"
                movies={trendingData.filter(m => m.genre === "Drama")}
            />
            <MovieRow
                title="Sci-Fi &amp; Fantasy"
                movies={trendingData.filter(m => m.genre === "Sci-Fi" || m.genre === "Fantasy")}
            />
        </div>  
        <Footer />
    </div>
  );
}   

export default NewAndTrending;