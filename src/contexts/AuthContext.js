'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        if (token && userData) {
            setUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const data = await authService.login(email, password);
        localStorage.setItem('token', data.token);

        // Iz JWT-a izvuci email i čuvaj usera
        const payload = JSON.parse(atob(data.token.split('.')[1]));
        const userInfo = { email: payload.sub };
        localStorage.setItem('user', JSON.stringify(userInfo));
        setUser(userInfo);

        return data;
    };

    const register = async (firstName, lastName, email, password) => {
        await authService.register(firstName, lastName, email, password);
        return await login(email, password);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);