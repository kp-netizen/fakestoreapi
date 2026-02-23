import { Link } from 'react-router-dom';
import { Button } from '../../ui/Button/Button';
import { CategoryBadge } from '../../ui/CategoryBadge/CategoryBadge';
import { ProductRating } from '../../ui/ProductRating/ProductRating';


export interface CardData {
	id: number;
	title: string;
	price: number;
	description: string;
	category: string;
	image: string;
	rating: { rate: number; count: number };
}

export const Card = ({ card }: { card: CardData }) => {
	return (
		<article className="Card">
			<div className="Card__image-wrap">
				<img className="Card__image" src={card.image} alt={card.title} />
			</div>
			<div className="Card__content">
				<CategoryBadge category={card.category} />
				<h3 className="Card__title">{card.title}</h3>
				<p className="Card__description">{card.description}</p>
				<div className="Card__footer">
					<ProductRating rate={card.rating.rate} count={card.rating.count} />
					<p className="Card__price">${card.price.toFixed(2)}</p>
					<Link to={`/product/${card.id}`}>
						<Button variant="primary">Подробнее</Button>
					</Link>
				</div>
			</div>
		</article>
	);
};