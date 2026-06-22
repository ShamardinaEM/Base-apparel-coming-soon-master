import "./App.css";
import logo from "./assets/logo.svg";
import heroImage from "/hero-mobile.jpg";
import iconArrow from "./assets/icon-arrow.svg"
import iconError from "./assets/icon-error.svg"
import { useState } from "react";

function App() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const validateEmail = (email: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!email) {
            setError("Email is required!");
            return;
        }

        if (!validateEmail(email)) {
            setError("Please enter a valid email address!");
            return;
        }

        setError("");
    };

    return (
        <>
            <header>
                <img src={logo} alt="logo" />
            </header>
            <div className="hero-image">
                <img src={heroImage} alt="" />
            </div>
            <main>
                <div className="wrapper">
                    <h1>
                        <div className="word">We're</div>
                        <span>coming soon</span>
                    </h1>
                    <p>
                        Hello fellow shoppers! We're currently building our new
                        fashion store. Add your email below to stay up-to-date
                        with announcements and our launch deals.
                    </p>
                    <form onSubmit={handleSubmit} noValidate>
                        <input
                            type="email"
                            name="email-input"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                            }}
                            onInvalid={(e) => e.preventDefault()}
                            className={`email-input ${error ? "error" : ""}`}
                            maxLength={25}
                        />
                        <button type="submit">
                            <img src={iconArrow} alt="iconArrow" />
                        </button>
                        {error ? <img className="error-icon" src={iconError} alt="iconError" /> : ""}
                    </form>
                    <span className="error-text">{error}</span>
                </div>
            </main>
            <footer className="attribution">
                Challenge by
                <a
                    href="https://www.frontendmentor.io?ref=challenge"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Frontend Mentor
                </a>
                . Coded by
                <a
                    href="https://github.com/ShamardinaEM"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ShamardinaEM
                </a>
                .
            </footer>
        </>
    );
}

export default App;
