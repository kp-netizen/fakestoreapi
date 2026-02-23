
import { type ReactNode } from 'react'
import { AuthProvider } from './AuthContext'
import { AuthModalProvider } from './AuthModalContex'


const AppProviders = ({ children }: { children: ReactNode }) => {
	return (
		<AuthProvider>
			<AuthModalProvider>
				{children}
			</AuthModalProvider>
		</AuthProvider>
	)
}

export { AppProviders };