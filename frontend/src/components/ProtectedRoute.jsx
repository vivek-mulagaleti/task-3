import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ user, loading, children }) {
    if (loading) return <div>Loading authorization status...</div>;
    if (!user) return <Navigate to="/login" replace />;
    return children;
}