import { useEffect, useState } from "react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import {
    getProgress,
    getHistory
} from "../services/api";

import "./Dashboard.css";

function Dashboard() {
    const [progress, setProgress] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const [progressData, historyData] =
                await Promise.all([
                    getProgress(),
                    getHistory()
                ]);

            setProgress(progressData);
            setHistory(historyData);
        } catch (error) {
            console.error("Dashboard loading failed:", error);
        } finally {
            setLoading(false);
        }
    };

    const chartData = [...history]
        .reverse()
        .map((item, index) => ({
            interview: index + 1,
            role: item.role,
            score: Number(item.score)
        }));

    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading your analytics...
            </div>
        );
    }

    return (
        <div className="dashboard-page">

            <div className="dashboard-heading">
                <div>
                    <p className="dashboard-eyebrow">
                        PERFORMANCE OVERVIEW
                    </p>

                    <h1>Analytics Dashboard</h1>

                    <p>
                        Track your interview preparation
                        and measure your improvement.
                    </p>
                </div>
            </div>

            {progress && (
                <div className="stats-grid">

                    <div className="stat-card">
                        <span>Total Interviews</span>
                        <h2>{progress.total_interviews}</h2>
                        <small>Practice sessions completed</small>
                    </div>

                    <div className="stat-card">
                        <span>Average Score</span>
                        <h2>{progress.average_score}</h2>
                        <small>Out of 10</small>
                    </div>

                    <div className="stat-card">
                        <span>Best Score</span>
                        <h2>{progress.best_score}</h2>
                        <small>Your personal best</small>
                    </div>

                    <div className="stat-card">
                        <span>Latest Score</span>
                        <h2>{progress.latest_score}</h2>
                        <small>Most recent interview</small>
                    </div>

                </div>
            )}

            <section className="dashboard-chart">

                <div className="dashboard-section-heading">
                    <div>
                        <h2>Performance Trend</h2>
                        <p>Your interview scores over time</p>
                    </div>
                </div>

                {chartData.length > 0 ? (
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={320}>
                            <LineChart data={chartData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="var(--border)"
                                />

                                <XAxis
                                    dataKey="interview"
                                    stroke="var(--muted)"
                                />

                                <YAxis
                                    domain={[0, 10]}
                                    stroke="var(--muted)"
                                />

                                <Tooltip
                                    contentStyle={{
                                        background: "var(--surface)",
                                        border: "1px solid var(--border)",
                                        borderRadius: "12px",
                                        color: "var(--text)"
                                    }}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="score"
                                    stroke="var(--primary)"
                                    strokeWidth={3}
                                    dot={{ r: 5 }}
                                    activeDot={{ r: 7 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="dashboard-empty">
                        Complete your first interview to see
                        your performance trend.
                    </div>
                )}

            </section>

            <section className="dashboard-history">

                <div className="dashboard-section-heading">
                    <div>
                        <h2>Interview History</h2>
                        <p>All your completed practice sessions</p>
                    </div>
                </div>

                {history.length > 0 ? (
                    <div className="dashboard-table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Role</th>
                                    <th>Interview Type</th>
                                    <th>Score</th>
                                </tr>
                            </thead>

                            <tbody>
                                {history.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.role}</td>
                                        <td>{item.interview_type}</td>
                                        <td>
                                            <span className="dashboard-score">
                                                {item.score}/10
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="dashboard-empty">
                        No interviews completed yet.
                    </div>
                )}

            </section>

        </div>
    );
}

export default Dashboard;
