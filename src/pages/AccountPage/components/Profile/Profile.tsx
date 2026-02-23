import './Profile.scss';
import type { User } from '../../../../types/User';
import { useAuth } from '../../../../hooks/useAuth';
import { Button } from '../../../../ui/Button/Button';

const Profile = ({ userdata }: { userdata: User }) => {
	console.log(userdata, 'userdata');
	const { logout } = useAuth();
	return (
		<div className="profile">
			<h2 className="profile__title">Профиль</h2>
			<div className="profile__grid">
				<img src="https://st.depositphotos.com/1779253/5140/v/450/depositphotos_51402215-stock-illustration-male-avatar-profile-picture-use.jpg" alt="" />
				<div className="profile__field">
					<span className="profile__label">Имя</span>
					<span className="profile__value">{userdata?.name.firstname}</span>
				</div>
				<div className="profile__field">
					<span className="profile__label">Фамилия</span>
					<span className="profile__value">{userdata?.name.lastname}</span>
				</div>
				<div className="profile__field">
					<span className="profile__label">Телефон</span>
					<span className="profile__value">{userdata?.phone}</span>
				</div>
				<div className="profile__field">
					<span className="profile__label">Город</span>
					<span className="profile__value">{userdata?.address.city}</span>
				</div>
				<div className="profile__field">
					<span className="profile__label">Улица</span>
					<span className="profile__value">{userdata?.address.street}</span>
				</div>
				<div className="profile__field">
					<span className="profile__label">Дом</span>
					<span className="profile__value">{userdata?.address.number}</span>
				</div>
				<div className="profile__field">
					<span className="profile__label">Почтовый индекс</span>
					<span className="profile__value">{userdata?.address.zipcode}</span>
				</div>

			</div>
			<Button className='profile__btn' variant='secondary' onClick={() => logout()}>Выйти</Button>
		</div>
	);
};

export { Profile };