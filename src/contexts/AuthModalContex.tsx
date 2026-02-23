/* eslint-disable react-refresh/only-export-components -- контекст экспортирует Provider, хук и тип */
import {
	createContext,
	useContext,
	useState,
	useCallback,
	useMemo,
	type ReactNode,
} from 'react';

export type AuthModalContextValue = {
	isOpenAuthModal: boolean;
	openAuthModal: () => void;
	closeAuthModal: () => void;
};

const AuthModalContext = createContext<AuthModalContextValue | null>(null);
AuthModalContext.displayName = 'AuthModalContext';

const AuthModalProvider = ({ children }: Readonly<{ children: ReactNode }>) => {
	const [isOpenAuthModal, setIsOpenAuthModal] = useState(false);
	const openAuthModal = useCallback(() => {
		setIsOpenAuthModal(true)
	}, []);
	const closeAuthModal = useCallback(() => setIsOpenAuthModal(false), []);

	const value = useMemo(
		() => ({ isOpenAuthModal, openAuthModal, closeAuthModal }),
		[isOpenAuthModal, openAuthModal, closeAuthModal],
	);

	return (
		<AuthModalContext.Provider value={value}>
			{children}
		</AuthModalContext.Provider>
	);
}


const useAuthModal = (): AuthModalContextValue => {
	const ctx = useContext(AuthModalContext);
	if (ctx === null) {
		throw new Error('useAuthModal must be used within AuthModalProvider');
	}
	return ctx;
}

export { AuthModalContext, AuthModalProvider, useAuthModal };