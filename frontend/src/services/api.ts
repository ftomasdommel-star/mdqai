import axios from "axios";

const API_BASE_URL =
    process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("mdqai_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth services
export const authService = {
    register: async (name: string, email: string, password: string) => {
        const response = await api.post("/auth/register", {
            name,
            email,
            password,
        });
        return response.data;
    },

    login: async (email: string, password: string) => {
        const response = await api.post("/auth/login", { email, password });
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get("/auth/me");
        return response.data;
    },
};

// Chat service
export const chatService = {
    sendMessage: async (message: string) => {
        const response = await api.post("/chat", { message });
        return response.data;
    },
};

// Contact service
export const contactService = {
    submitContact: async (data: {
        subject: string;
        message: string;
        companyName?: string;
        phone?: string;
    }) => {
        const response = await api.post("/contact", data);
        return response.data;
    },
};

// Services
export const servicesApi = {
    getServices: async () => {
        const response = await api.get("/services");
        return response.data;
    },

    getCompanyInfo: async () => {
        const response = await api.get("/company");
        return response.data;
    },
};

// Booking service
export const bookingService = {
    getAvailableSlots: async (date: string) => {
        const response = await api.get(`/booking/slots?date=${date}`);
        return response.data;
    },

    createBooking: async (data: {
        date: string;
        timeSlot: string;
        teamMemberId: string;
        service?: string;
        notes?: string;
    }) => {
        const response = await api.post("/booking", data);
        return response.data;
    },

    getMyBookings: async () => {
        const response = await api.get("/booking/my-bookings");
        return response.data;
    },

    cancelBooking: async (id: string) => {
        const response = await api.delete(`/booking/${id}`);
        return response.data;
    },
};

// Pricing service
export const pricingService = {
    getPricingData: async () => {
        const response = await api.get("/pricing");
        return response.data;
    },
};

// Team service
export const teamService = {
    getTeamMembers: async () => {
        const response = await api.get("/team");
        return response.data;
    },
};

export default api;
