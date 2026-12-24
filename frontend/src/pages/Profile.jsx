
import { useEffect, useState } from "react";

import { getCurrentUser } from "../services/authService";
import { getProgress } from "../services/api";

import "./Profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [progress, setProgress] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const [userData, progressData] =
                await Promise.all([
                    getCurrentUser(),
                    getProgress()
                ]);

            setUser(userData);
            setProgress(progressData);

        } catch (error) {
            console.error("Profile loading failed:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-loading">
                Loading profile...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="profile-loading">
                Unable to load profile information.
            </div>
        );
    }

    const initials = user.name
        .split(" ")
        .map(part => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="profile-page">

            <div className="profile-heading">
                <p>ACCOUNT</p>
                <h1>My Profile</h1>
                <span>
                    Manage your account and view your progress.
                </span>
            </div>

            <section className="profile-card">

                <div className="profile-avatar">
                    {initials}
                </div>

                <div className="profile-identity">
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <span className="profile-status">
                        Active Account
                    </span>
                </div>

            </section>

            <section className="profile-details">

                <h2>Personal Information</h2>

                <div className="profile-detail-grid">

                    <div className="profile-detail">
                        <label>Full Name</label>
                        <p>{user.name}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Email Address</label>
                        <p>{user.email}</p>
                    </div>

                    <div className="profile-detail">
                        <label>User ID</label>
                        <p>#{user.id}</p>
                    </div>

                </div>

            </section>

            <section className="profile-details">

                <h2>Practice Overview</h2>

                <div className="profile-stats">

                    <div>
                        <span>Total Interviews</span>
                        <h3>{progress?.total_interviews ?? 0}</h3>
                    </div>

                    <div>
                        <span>Average Score</span>
                        <h3>{progress?.average_score ?? 0}</h3>
                    </div>

                    <div>
                        <span>Best Score</span>
                        <h3>{progress?.best_score ?? 0}</h3>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Profile;
