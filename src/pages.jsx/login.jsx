import React, { useState } from 'react';
import "./login.css";
import { useNavigate, Link } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (email && password) {
            navigate("/logindetails");
        } else {
            setError("Please enter your email and password.");
        }
    };

    return (
        <div className="login-page">
            <div className="login-bg" />
            <div className="login-nav">
                <span className="netflix-logo-auth">NETFLIX</span>
            </div>
            <div className="login-container">
                <h2>Sign In</h2>
                <form onSubmit={handleLogin} className="login-form">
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
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="auth-input"
                    />
                    {error && <p className="error-message">{error}</p>}
                    <button type="submit" className="auth-btn-submit">Sign In</button>
                    <div className="login-options">
                        <label className="remember-me">
                            <input type="checkbox" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="need-help">Need help?</a>
                    </div>
                </form>
                <div className="auth-bottom">
                    <p className="auth-switch-prompt">
                        New to Netflix? <Link to="/signup" className="auth-switch-link">Sign up now.</Link>
                    </p>
                    <p className="recaptcha-notice">
                        This page is protected by Google reCAPTCHA to ensure you're not a bot.
                        <span className="learn-more"> Learn more.</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;