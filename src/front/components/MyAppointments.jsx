import React, { useState, useEffect } from "react";
import { getMyAppointments } from "../apiActions";

export const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            const result = await getMyAppointments();
            if (result.success) {
                setAppointments(result.data);
            } else {
                console.error(result.message);
            }
            setLoading(false);
        };
        fetchAppointments();
    }, []);

    if (loading) return <div className="container mt-5 text-center">Loading your appointments...</div>;

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-primary">My Appointments</h2>
            {appointments.length === 0 ? (
                <div className="alert alert-info">You don't have scheduled appointments yet.</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover shadow-sm">
                        <thead className="table-primary">
                            <tr>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Description</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((appo) => (
                                <tr key={appo.id}>
                                    <td>{appo.date}</td>
                                    <td>{appo.time}</td>
                                    <td>{appo.description || "Without description"}</td>
                                    <td>
                                        <span className={`badge ${appo.status === 'pending' ? 'bg-warning' : 'bg-success'}`}>
                                            {appo.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
