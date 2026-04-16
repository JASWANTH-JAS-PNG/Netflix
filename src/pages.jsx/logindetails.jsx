import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";

function LoginDetails() {
    const navigate = useNavigate();
    return (
        <div className="login-page">
            <div className="login-bg" />
            <div className="login-nav">
                <span className="netflix-logo-auth">NETFLIX</span>
            </div>
            <div className="login-container" style={{ textAlign: "center" }}>
                <h2 style={{ marginBottom: "20px" }}>Welcome Back!</h2>
                <p style={{ color: "#b3b3b3", marginBottom: "32px", fontSize: "1em" }}>
                    You're now signed in to <strong style={{ color: "#fff" }}>Netflix</strong>.
                </p>
                <button className="auth-btn-submit" onClick={() => navigate("/")}>
                    Start Watching
                </button>
                <p style={{ marginTop: "20px", color: "#737373", fontSize: "0.9em" }}>
                    <Link to="/login" className="auth-switch-link">Sign in with a different account</Link>
                </p>
            </div>
        </div>
    );
}

export default LoginDetails;
