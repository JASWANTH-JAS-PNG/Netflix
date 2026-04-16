import React, { useState } from "react";
import "./signup.css";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSignup = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match. Please try again.");
            return;
        }
        navigate("/login");
    };

    return (
        <div className="signup-page">
            <div className="signup-bg" />
            <div className="signup-nav">
                <span className="netflix-logo-auth">NETFLIX</span>
            </div>
            <div className="signup-container">
                <h2>Sign Up</h2>
                <form onSubmit={handleSignup} className="signup-form">
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="auth-input"
                    />
                    <input
                        type="email"
                        placeholder="Email or phone number"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="auth-input"
                    />
                    <input
                        type="password"
                        placeholder="Add a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="auth-input"
                    />
                    <input
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="auth-input"
                    />
                    {error && <p className="error-message">{error}</p>}
                    <button type="submit" className="auth-btn-submit">Sign Up</button>
                </form>
                <div className="auth-bottom">
                    <p className="auth-switch-prompt">
                        Already have an account? <Link to="/login" className="auth-switch-link">Sign in now.</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Signup;
