import httpClient from '@/core/httpClient';

export const authService = {
    login: async (email, password) => {
        const response = await httpClient.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (firstName, lastName, email, password) => {
        const response = await httpClient.post('/auth/register', {
            firstName,
            lastName,
            email,
            password,
        });
        return response.data;
    },
};