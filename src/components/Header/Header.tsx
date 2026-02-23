import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../ui/Button/Button';
import { useAuthModal } from '../../contexts/AuthModalContex';

export const Header = () => {
	const { isAuth } = useAuth();
	const { openAuthModal } = useAuthModal();

	const handleAuth = () => {
		openAuthModal();
	};

	return (
		<header className="header">
			<div className="header__inner">
				<NavLink to="/" className="header__logo">
					<img src="https://fakestoreapi.com/icons/logo.png" alt="My Store" />
					{' '}
					FakeStoreAPI
				</NavLink>

				<nav className="header__nav">
					<NavLink to="/">Каталог</NavLink>
					{isAuth && <NavLink to="/account">Личный кабинет</NavLink>}

					{!isAuth && <Button variant='ghost' onClick={() => handleAuth()}>Войти</Button>}

				</nav>
			</div>
		</header>
	);
}
