import React, { useState } from 'react';
import axios from 'axios';

axios.defaults.withCredentials = true; // Essential to send cookies to backend

export default function Login({ setAuthUser }) {
    const [isSignup, setIsSignup] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isSignup ? 'signup' : 'login';
        try {
            const res = await axios.post(`http://localhost:5000/api/${endpoint}`, { username, password });
            setMessage(res.data.message);
            if (!isSignup) {
                setAuthUser(res.data.username);
            }
        } catch (err) {
            setMessage(err.response?.data?.message || "An error occurred");
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>{isSignup ? "Create Account" : "Login"}</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Username: </label>
                    <input type="text" value={username} onChange={e => setUsername(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Password: </label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <button type="submit" style={{ padding: '8px 16px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    {isSignup ? "Sign Up" : "Log In"}
                </button>
            </form>
            {message && <p style={{ marginTop: '10px', color: 'blue' }}>{message}</p>}
            <button onClick={() => setIsSignup(!isSignup)} style={{ background: 'none', border: 'none', color: '#007bff', textDecoration: 'underline', marginTop: '15px', cursor: 'pointer' }}>
                {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
            </button>
        </div>
    );
}