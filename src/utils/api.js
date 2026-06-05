import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { notificationRef } from './notificationRef';

export const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.ethree.in';

export const getImageUrl = (url) => {
    if (!url || typeof url !== 'string') return null;
    let cleanUrl = url.trim();
    if (!cleanUrl) return null;
    
    try {
        if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
            const urlObj = new URL(cleanUrl);
            const host = urlObj.hostname;
            // If it's a local IP, our API domain, or any IP address, use BASE_URL instead
            const isIP = /^(\d{1,3}\.){3}\d{1,3}$/.test(host);
            if (host === 'localhost' || host === '127.0.0.1' || host === 'api.ethree.in' || host === 'ethree.in' || isIP) {
                cleanUrl = urlObj.pathname + urlObj.search;
            }
        }
    } catch (e) {
        // Ignore parsing errors, it will be handled below
    }

    if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
        return encodeURI(cleanUrl);
    }
    
    if (!cleanUrl.startsWith('/')) {
        cleanUrl = '/' + cleanUrl;
    }
    return encodeURI(`${BASE_URL}${cleanUrl}`);
};

const getHeaders = async (isFormData = false) => {
    const token = await AsyncStorage.getItem('token');
    const headers = {
        'Accept': 'application/json',
    };
    
    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
};

export const api = {
    async checkConnectivity() {
        const state = await NetInfo.fetch();
        if (!state.isConnected) {
            throw new Error('No internet connection');
        }
    },

    async get(endpoint) {
        await this.checkConnectivity();
        const headers = await getHeaders();
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'GET',
            headers,
        });
        return this.handleResponse(response);
    },

    async post(endpoint, body, isFormData = false) {
        await this.checkConnectivity();
        const headers = await getHeaders(isFormData);
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers,
            body: isFormData ? body : JSON.stringify(body),
        });
        return this.handleResponse(response);
    },

    async put(endpoint, body, isFormData = false) {
        await this.checkConnectivity();
        const headers = await getHeaders(isFormData);
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers,
            body: isFormData ? body : JSON.stringify(body),
        });
        return this.handleResponse(response);
    },

    async delete(endpoint) {
        await this.checkConnectivity();
        const headers = await getHeaders();
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'DELETE',
            headers,
        });
        return this.handleResponse(response);
    },

    async handleResponse(response) {
        const contentType = response.headers.get('content-type');
        let data;
        if (contentType && contentType.includes('application/json')) {
            data = await response.json();
        } else {
            data = await response.text();
        }

        if (!response.ok) {
            const error = (data && data.message) || response.statusText;
            throw new Error(error);
        }

        return data;
    }
};

export const testBookingCreationSupport = async () => {
    const endpoint = '/api/orders/e4/checkout';
    console.log('--- STARTING BOOKING CREATION TEST ---');
    console.log('Testing endpoint:', BASE_URL + endpoint);
    
    try {
        const headers = await getHeaders();
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                items: [
                    {
                        id: "MEGA COMBO ADULTS",
                        name: "MEGA COMBO ADULTS",
                        price: 500,
                        quantity: 1
                    }
                ]
            }),
        });

        console.log('Status Code:', response.status);
        
        let body;
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            body = await response.json();
        } else {
            body = await response.text();
        }
        
        console.log('Response Body:', body);

        if (response.status === 200 || response.status === 201) {
            console.log('RESULT: ✅ Checkout POST supported — booking creation is working!');
        } else {
            console.log(`RESULT: ❌ Checkout POST failed with status ${response.status}`);
        }
    } catch (error) {
        console.log('RESULT: ❌ Request failed with error:', error.message);
    }
    console.log('--- END OF BOOKING CREATION TEST ---');
};


export default api;
