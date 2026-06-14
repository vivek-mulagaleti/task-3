import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
    const [authUser, setAuthUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Persist session if window reloads by checking backend token validation status
    useEffect(() => {
        axios.get('http://localhost:5000/api/check-auth')
            .then(res => {
                if (res.data.authenticated) setAuthUser(res.data.username);
            })
            .catch(() => setAuthUser(null))
            .finally(() => setLoading(false));
    }, []);

    const handleLogout = async () => {
        await axios.post('http://localhost:5000/api/logout');
        setAuthUser(null);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={
                    authUser ? <Navigate to="/dashboard" replace /> : <Login setAuthUser={setAuthUser} />
                } />
                <Route path="/dashboard" element={
                    <ProtectedRoute user={authUser} loading={loading}>
                        <Dashboard user={authUser} handleLogout={handleLogout} />
                    </ProtectedRoute>
                } />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}