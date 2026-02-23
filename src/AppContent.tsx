import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ProductsPage } from './pages/ProductsPage/ProductsPage'
import { ProductDetail } from './pages/ProductDetail/ProductDetail'
import { AccountPage } from './pages/AccountPage/AccountPage'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { ProtectedRoute } from './routes/ProtectedRoute/ProtectedRoute'
import { Modal } from './components/Modal/Modal'
import { AuthForm } from './components/AuthForm/AuthForm'
import { useAuthModal } from './contexts/AuthModalContex'
import { useAuth } from './hooks/useAuth'
import { useState } from 'react'
import type { LoginCredentials } from './types/Auth';


const pageVariants = {
	initial: {
		opacity: 0,
		y: 12,
	},
	animate: {
		opacity: 1,
		y: 0,
	},
	exit: {
		opacity: 0,
		y: -12,
	},
}

const pageTransition = {
	type: 'tween' as const,
	ease: 'easeInOut' as const,
	duration: 0.25,
}


const AppContent = () => {
	const location = useLocation()
	const { isOpenAuthModal, closeAuthModal } = useAuthModal();
	const { login } = useAuth();
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const handleAuthSubmit = (values: LoginCredentials) => {
		console.log(values, 'values');
		login(values)
			.then(() => {
				closeAuthModal();
			})
			.catch(() => {
				setErrorMessage("Неверный логин или пароль");
			});
	};

	return (
		<>
			<div className="App">
				<Header />
				<main className="main">
					<AnimatePresence mode="wait">
						<motion.div
							key={location.pathname}
							className="main__page"
							variants={pageVariants}
							initial="initial"
							animate="animate"
							exit="exit"
							transition={pageTransition}
						>
							<Routes location={location}>
								<Route path="/" element={<ProductsPage />} />
								<Route path="/product/:id" element={<ProductDetail />} />
								<Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
							</Routes>
						</motion.div>
					</AnimatePresence>
				</main>
				<Footer />
			</div>
			<Modal title="Войти" onClose={closeAuthModal} isOpen={isOpenAuthModal}>
				<AuthForm onSubmit={handleAuthSubmit} errorMessage={errorMessage} />
			</Modal>
		</>
	)
}

export default AppContent;