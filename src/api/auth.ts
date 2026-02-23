
import { fetchApi } from './client';
import type { LoginCredentials, AuthResponse } from '../types/Auth';
import type { User } from '../types/User';

const Auth = async (credentials: LoginCredentials) => {
	return fetchApi<AuthResponse>('/auth/login', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(credentials),
	});
};


const getUsersId = async (id: number) => {
	return fetchApi<User>(`/users/${id}`);
};

export { getUsersId, Auth };