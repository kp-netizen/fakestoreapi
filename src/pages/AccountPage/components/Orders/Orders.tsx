import './Orders.scss';
import { Link } from 'react-router-dom';
import { Button } from '../../../../ui/Button/Button';



const Orders = () => {
	return (
		<div className="orders">
			<h2 className="orders__title">Мои заказы</h2>
			<div className="orders__orders-empty">
				<p className="orders__orders-empty-text">
					У вас пока нет заказов
				</p>
				<Link to="/">
					<Button variant='primary'>Перейти в каталог</Button>
				</Link>
			</div>
		</div>
	)
}

export { Orders };