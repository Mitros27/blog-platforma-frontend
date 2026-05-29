import httpClient from '@/core/httpClient';

export const postService = {
    getAll: async () => {
        const response = await httpClient.get('/api/posts');
        return response.data;
    },

    getById: async (id) => {
        const response = await httpClient.get(`/api/posts/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await httpClient.post('/api/posts', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await httpClient.put(`/api/posts/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await httpClient.delete(`/api/posts/${id}`);
        return response.data;
    },
};