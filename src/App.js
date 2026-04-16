import React from "react";
import Login from "./pages.jsx/login";
import LoginDetails from "./pages.jsx/logindetails";
import Signup from "./pages.jsx/Signup";
import Home from "./pages.jsx/home";
import TVShows from "./pages.jsx/tvshows";
import MoviesPage from "./pages.jsx/moviespage";
import MyList from "./pages.jsx/mylist";
import NewAndTrending from "./pages.jsx/NewandTrending";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";

function App() {
    return (
        <div className="App">
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/tv-shows" element={<TVShows />} />
                    <Route path="/movies" element={<MoviesPage />} />
                    <Route path="/my-list" element={<MyList />} />
                    <Route path="/new-and-trending" element={<NewAndTrending />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/logindetails" element={<LoginDetails />} />
                    <Route path="/signup" element={<Signup />} />

                </Routes>
            </Router>
        </div>
    );
}

export default App;