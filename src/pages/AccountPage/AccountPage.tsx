import './AccountPage.scss';
import { motion } from 'framer-motion';

import { useAuth } from '../../hooks/useAuth';
import { useUser } from '../../hooks/useUser';
import { Loader } from '../../components/Loader/Loader';

import { Profile } from './components/Profile/Profile';
import type { User } from '../../types/User';
import { Orders } from './components/Orders/Orders';

const blockVariants = {
	hidden: { opacity: 0, y: 20 },
	transition: { duration: 0.3, ease: 'easeOut' },
	visible: {
		opacity: 1,
		y: 0,

	},
};

const AccountPage = () => {
	const { userId } = useAuth();
	const { userdata, loading, error } = useUser(Number(userId));

	return (
		<div className="account-page">
			{loading && <Loader />}
			{error && <p>{error.message}</p>}
			{!loading && !error && (
				<div className="account-page__container">
					<motion.div
						className="account-page__welcome"
						variants={blockVariants}
						initial="hidden"
						animate="visible"
					>
						<h2 className="account-page__title">Личный кабинет</h2>
						<p className="account-page__greeting">
							Добро пожаловать, <span>{userdata?.name.firstname} {userdata?.name.lastname}</span>
						</p>
					</motion.div>

					<motion.section
						className="account-page__section account-page__profile"
						variants={blockVariants}
						initial="hidden"
						animate="visible"
						transition={{ delay: 0.05 }}
					>
						<Profile userdata={userdata as User} />
					</motion.section>

					<motion.section
						className="account-page__section account-page__orders"
						variants={blockVariants}
						initial="hidden"
						animate="visible"
						transition={{ delay: 0.1 }}
					>
						<Orders />

					</motion.section>
				</div>
			)}
		</div>
	);
};

export { AccountPage };
