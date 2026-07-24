import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import axios from 'axios';
import App from './App.tsx';
import './index.css';

// Frontend (Cloudflare Pages) and backend now live on separate origins, so the
// many bare `axios.get("/api/...")` calls can no longer rely on same-origin /
// the dev proxy. Point the global axios instance at the API origin and send
// cookies cross-origin. `${VITE_API_BASE_URL}/api/...`-style absolute calls are
// unaffected (axios ignores baseURL when the URL is absolute).
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';
axios.defaults.withCredentials = true;

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
);
