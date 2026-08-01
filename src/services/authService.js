import axios from "axios";
import { jwtDecode } from 'jwt-decode';

const API_URL = import.meta.env.VITE_API_URL;


export const authService = {
    login: async (documento, contrasenna) => {
        const response = await axios.post(`${API_URL}/auth/login`, {
            documento: documento,
            contrasenna: contrasenna
        });

        if (response.data.token) {
            try{
                const decoded = jwtDecode(response.data.token);
                const role = decoded.role || decoded.roles || decoded.authorities || '';

                const isUserAdmin = Array.isArray(role) 
                ? role.includes('ROLE_ADMIN') || role.includes('ADMIN')
                : role === 'ROLE_ADMIN' || role === 'ADMIN';

                if (!isUserAdmin) {
                    throw new Error('NO_ADMIN_ROLE');
                }
                localStorage.setItem('admin_jwt_token', response.data.token);
            } catch (error) {
                if (error.message === 'NO_ADMIN_ROLE') {
                    throw new Error('No tienes los permisos necesarios para ingresar al panel administrativo.');
                }
                throw error;
            }
        }
        localStorage.setItem('admin_jwt_token', response.data.token);
    },

    logout: () => {
        localStorage.removeItem('admin_jwt_token');
        window.location.href = '/login';
    },
    
    getToken: () => {
        return localStorage.getItem('admin_jwt_token');
    },

    getUserData: () => {
        const token = localStorage.getItem('admin_jwt_token');
        if (!token) return null;
        try {
            return jwtDecode(token);  
        } catch (error) {
            return null;
        }
    },

    getUserRole: () => {
        const decoded = authService.getUserData();
        if (!decoded) return null;
        return decoded.role || decoded.roles || decoded.authorities || null;
    }

}
