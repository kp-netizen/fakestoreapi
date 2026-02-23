import './ProductRating.scss';
import cn from 'classnames';


export interface ProductRatingProps {
	rate: number;
	count: number;
}

export const ProductRating = ({ rate, count, className = '' }: ProductRatingProps & { className?: string }) => {
	return (
		<div className={cn('rating', className)}>
			<span className="rating__stars" aria-label={`Рейтинг: ${rate} из 5`}>
				{[1, 2, 3, 4, 5].map((i) => (
					<span
						key={i}
						className={i <= Math.round(rate) ? 'rating__star rating__star--filled' : 'rating__star'}
					>
						★
					</span>
				))}
			</span>
			<span className="rating__count">{count} отзывов</span>
		</div>
	);
};

