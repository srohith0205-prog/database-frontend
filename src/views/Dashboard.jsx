import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loggedInUser = localStorage.getItem('user');
        if (loggedInUser) {
            setUser(JSON.parse(loggedInUser));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="container mt-5">
            <div className="card shadow-sm border-0 rounded-3">
                <div className="card-header bg-primary text-white p-4">
                    <div className="d-flex justify-content-between align-items-center">
                        <h3 className="mb-0">Welcome, {user.name}!</h3>
                        <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
                    </div>
                </div>
                <div className="card-body p-4">
                    <p className="lead">You have successfully logged into the Student Management System.</p>
                    <hr />
                    <h5>Your Profile Details:</h5>
                    <ul className="list-group list-group-flush mt-3">
                        <li className="list-group-item"><strong>Student ID:</strong> {user.id}</li>
                        <li className="list-group-item"><strong>Name:</strong> {user.name}</li>
                        <li className="list-group-item"><strong>Email:</strong> {user.email}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
