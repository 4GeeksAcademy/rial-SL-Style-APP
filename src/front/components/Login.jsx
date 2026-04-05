import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGlobalReducer from '../hooks/useGlobalReducer';
import { login as loginAction } from '../apiActions';

export const Login = () => {
    const { dispatch } = useGlobalReducer();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const result = await loginAction(email, password);

        if (result.success) {
            
            dispatch({ type: 'login', payload: result.data }); 
            alert("¡Welcome back!");

            if (result.data.user.is_admin) {
                const backendUrl = import.meta.env.VITE_BACKEND_URL;
                window.location.href = `${backendUrl}/admin/`;
            } else {
                navigate('/');
            }
        } else {
            alert(result.message || "Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="container mt-5 mb-5 shadow p-4 rounded bg-light" style={{ maxWidth: "400px" }}>
            <h2 className="mb-4">Iniciar Sesión</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input 
                        type="email" 
                        className="form-control"
                        placeholder="example@mail.com" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        className="form-control"
                        placeholder="Enter your password"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>
                <button type="submit" className="btn btn-primary w-100">Sign In</button>
            </form>
        </div>
    );
};
