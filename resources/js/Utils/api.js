import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    // Do NOT use withCredentials for cross-origin local to remote
    withCredentials: false, 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
    },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    async login(email, password) {
        const response = await api.post('/login', { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },
    async register(userData) {
        const response = await api.post('/register', userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },
    async googleLogin(idToken) {
        const response = await api.post('/auth/google', { token: idToken });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },
    async logout() {
        try {
            await api.post('/logout');
        } catch (err) {
            console.warn('Logout API call failed, but clearing local session anyway', err);
        } finally {
            localStorage.removeItem('token');
        }
    },
    async getProfile() {
        const response = await api.get('/user');
        return response.data;
    },
    async deleteAccount() {
        await api.delete('/user');
        localStorage.removeItem('token');
    }
};

export const resumeService = {
    async getAll() {
        const response = await api.get('/resumes');
        return response.data;
    },
    async getOne(id) {
        const response = await api.get(`/resumes/${id}`);
        return response.data;
    },
    async save(resume) {
        // Our backend handles both create and update with POST /api/resumes
        const response = await api.post('/resumes', resume);
        return response.data;
    },
    async delete(id) {
        const response = await api.delete(`/resumes/${id}`);
        return response.data;
    }
};

export const letterService = {
    async getAll() {
        const response = await api.get('/cover-letters');
        return response.data;
    },
    async getOne(id) {
        const response = await api.get(`/letters/${id}/edit`);
        return response.data;
    },
    async save(letter) {
        const response = await api.post('/letters', letter);
        return response.data;
    },
    async delete(id) {
        const response = await api.delete(`/letters/${id}`);
        return response.data;
    }
};

export default api;
