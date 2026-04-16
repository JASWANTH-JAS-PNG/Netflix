import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <p className="footer-phone">Questions? Call 000-800-919-1694</p>
                <div className="footer-links">
                    <a href="#">FAQ</a>
                    <a href="#">Help Center</a>
                    <a href="#">Account</a>
                    <a href="#">Media Center</a>
                    <a href="#">Investor Relations</a>
                    <a href="#">Jobs</a>
                    <a href="#">Ways to Watch</a>
                    <a href="#">Terms of Use</a>
                    <a href="#">Privacy</a>
                    <a href="#">Cookie Preferences</a>
                    <a href="#">Corporate Information</a>
                    <a href="#">Contact Us</a>
                    <a href="#">Speed Test</a>
                    <a href="#">Legal Notices</a>
                    <a href="#">Only on Netflix</a>
                </div>
                <p className="footer-copy">Netflix &copy; 2026</p>
            </div>
        </footer>
    );
}

export default Footer;