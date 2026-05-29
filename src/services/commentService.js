import httpClient from '@/core/httpClient';

export const commentService = {
    getByPostId: async (postId) => {
        const response = await httpClient.get(`/api/posts/${postId}/comments`);
        return response.data;
    },

    create: async (postId, content) => {
        const response = await httpClient.post(`/api/posts/${postId}/comments`, { content });
        return response.data;
    },

    delete: async (commentId) => {
        const response = await httpClient.delete(`/api/comments/${commentId}`);
        return response.data;
    },
};