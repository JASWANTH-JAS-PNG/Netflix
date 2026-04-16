import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import MovieRow from "../components/movierow";
import Footer from "../components/Footer";
import { movies } from "../movies/Moviesdata";
import "./home.css";

function Home() {
    return (
        <div className="home">
            <Navbar />
            <Banner />
            <div className="home-rows">
                <MovieRow title="Trending Now" movies={movies.slice(0, 5)} />
                <MovieRow title="Top Rated" movies={movies.slice(5, 10)} />
                <MovieRow title="New Releases" movies={movies.slice(10, 15)} />
                <MovieRow title="Action & Adventure" movies={movies.filter(m => m.genre === "Action")} />
                <MovieRow title="Drama" movies={movies.filter(m => m.genre === "Drama")} />
            </div>
            <Footer />
        </div>
    );
}

export default Home;
