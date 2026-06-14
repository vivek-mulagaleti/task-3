# Technical Documentation: User Authentication & Protected Routes System

## 1. Executive Summary & Scope
This document profiles the implementation of a full-stack user authentication system built locally using Node.js, Express, and React. The architecture incorporates rigorous cryptographic password handling, JSON Web Token (JWT) session generation, secure state transport mechanisms, and declarative page protection. 

## 2. Requirements Matrix
- Password Hashing: Implemented via 'bcryptjs' with an asynchronous salt factor of 10.
- Token Isolation: Distributed using HttpOnly cookies to stop client-side Cross-Site Scripting (XSS) attacks.
- Frontend Guarding: Managed through a custom React Router 'ProtectedRoute' wrapper component.

## 3. Local Installation & Launch
1. Initialize Project Directory Structure:
   mkdir jwt-auth-project && cd jwt-auth-project && mkdir backend frontend

2. Install Backend Packages:
   cd backend && npm init -y && npm install express jsonwebtoken bcryptjs cookie-parser dotenv cors

3. Create the configuration file (.env):
   PORT=5000
   JWT_SECRET=your_secret_key_phrase
   FRONTEND_URL=http://localhost:5173

4. Bootstrap Frontend Packages:
   cd ../frontend && npm create vite@latest . -- --template react && npm install && npm install react-router-dom axios

5. Execution:
   - Run backend server: 'node server.js'
   - Run frontend development server: 'npm run dev'

## 4. Security Assessment & Analysis
By utilizing an HttpOnly response flag during cookie generation, the application instructs the browser's storage layer to hide the raw token value from JavaScript execution threads (document.cookie). This ensures that even if an application becomes vulnerable to XSS through an unauthorized script or malicious asset, the actor cannot read or extract the active user's authorization key. Session lifespans are explicitly constrained via target expiration boundaries (1 hour tokens) to reduce potential access liability windows.