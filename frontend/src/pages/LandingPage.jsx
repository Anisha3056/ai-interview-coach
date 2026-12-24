
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getCurrentUser } from "../services/authService";

import "./LandingPage.css";

function LandingPage() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const data = await getCurrentUser();
                setUser(data);
            } catch (error) {
                console.error("Failed to load user:", error);
            }
        };

        loadUser();
    }, []);

    return (
        <main className="home-page">

            <section className="home-hero">

                <div className="hero-content">

                    <span className="hero-badge">
                         YOUR PERSONAL AI INTERVIEW PARTNER
                    </span>

                    <h1>
                        Welcome back,
                        <span> {user?.name || "there"}!</span>
                    </h1>

                    <p>
                        Every interview is an opportunity to grow.
                        Let's make your next one count.
                    </p>

                    <div className="hero-actions">
                        <Link
                            to="/practice"
                            className="home-primary-btn"
                        >
                            Start Practicing →
                        </Link>

                        <Link
                            to="/dashboard"
                            className="home-secondary-btn"
                        >
                            View Performance
                        </Link>
                    </div>

                </div>

                <div className="hero-decoration">
                    <div className="decoration-text">
                        <span>PREPARE</span>
                        <span>PRACTICE</span>
                        <span>PERFORM</span>
                    </div>
                </div>

            </section>

            <section className="home-section">

                <div className="home-section-heading">
                    <p>YOUR WORKSPACE</p>
                    <h2>What would you like to do today?</h2>
                </div>

                <div className="home-action-grid">

                    <Link
                        to="/practice"
                        className="home-action-card"
                    >
                        <div className="action-icon">🎯</div>
                        <h3>Practice Interviews</h3>
                        <p>
                            Upload your resume, get personalized
                            questions and evaluate your answers.
                        </p>
                        <span>Start practice →</span>
                    </Link>

                    <Link
                        to="/dashboard"
                        className="home-action-card"
                    >
                        <div className="action-icon">📊</div>
                        <h3>Track Performance</h3>
                        <p>
                            Review your scores, interview history
                            and preparation progress.
                        </p>
                        <span>View analytics →</span>
                    </Link>

                    <Link
                        to="/profile"
                        className="home-action-card"
                    >
                        <div className="action-icon">👤</div>
                        <h3>Your Profile</h3>
                        <p>
                            View your account details and
                            interview practice overview.
                        </p>
                        <span>View profile →</span>
                    </Link>

                </div>

            </section>

            <section className="home-tip">

                <span>💡</span>

                <div>
                    <h3>A little practice goes a long way.</h3>
                    <p>
                        Stay consistent, review your feedback
                        and work on your improvement areas.
                    </p>
                </div>

            </section>

        </main>
    );
}

export default LandingPage;
