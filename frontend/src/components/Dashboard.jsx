import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard({ user, handleLogout }) {
    const [data, setData] = useState('');

    useEffect(() => {
        axios.get('http://localhost:5000/api/dashboard')
            .then(res => setData(res.data.secretData))
            .catch(err => setData("Failed to fetch protected content."));
    }, []);

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Dashboard</h1>
            <h3>Welcome, User: <span style={{ color: 'green' }}>{user}</span></h3>
            <div style={{ padding: '20px', background: '#f4f4f4', display: 'inline-block', borderRadius: '5px', margin: '20px 0' }}>
                <strong>Secret Data from Protected API Route:</strong>
                <p>{data}</p>
            </div>
            <br />
            <button onClick={handleLogout} style={{ padding: '8px 16px', background: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>
                Logout
            </button>
        </div>
    );
}