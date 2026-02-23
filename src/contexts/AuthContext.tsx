import { createContext, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Auth } from '../api/auth';
import type { LoginCredentials } from '../types/Auth';

const TOKEN_KEY = 'auth_token';

export type AuthContextType = {
	isAuth: boolean;
	userId: string | null;
	login: (credentials: LoginCredentials) => Promise<void>;
	logout: () => void;
	loading: boolean;
	error: Error | null;
};

const AuthContext = createContext<AuthContextType | null>(null);

const getUserIdFromToken = (token: string) => {
	try {
		const base64Url = token.split('.')[1];
		const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
		const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
			return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
		}).join(''));

		const data = JSON.parse(jsonPayload);
		return data.sub;
	} catch (error) {
		console.error("Ошибка декодирования токена:", error);
		return null;
	}
}

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const navigate = useNavigate();
	const [isAuth, setIsAuth] = useState(() => !!localStorage.getItem(TOKEN_KEY));
	const [loading, setLoading] = useState(false);
	const [userId, setuserId] = useState(() => {
		if (localStorage.getItem(TOKEN_KEY)) {
			return getUserIdFromToken(localStorage.getItem(TOKEN_KEY) || '');
		}
		return null;
	});
	const [error, setError] = useState<Error | null>(null);

	const login = useCallback(async (credentials: LoginCredentials) => {
		setLoading(true);
		setError(null);
		try {
			const data = await Auth(credentials);
			if (data.token) {
				localStorage.setItem(TOKEN_KEY, data.token);
				setuserId(getUserIdFromToken(data.token));
				setIsAuth(true);
				navigate('/account');
			}
		} catch (err) {
			const errorObject = err instanceof Error ? err : new Error(String(err));
			setError(errorObject);
			throw errorObject; // Пробрасываем ошибку дальше
		} finally {
			setLoading(false);
		}
	}, [navigate]);

	const logout = useCallback(() => {
		setIsAuth(false);
		localStorage.removeItem(TOKEN_KEY);
		navigate('/');
	}, [navigate]);

	const value: AuthContextType = { isAuth, login, logout, loading, error, userId };

	return (
		<AuthContext.Provider value={value}>
			{children}
		</AuthContext.Provider>
	);
}

export { AuthContext, AuthProvider };