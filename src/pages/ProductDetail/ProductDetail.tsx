import './ProductDetail.scss';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductById } from '../../hooks/useProducts';
import { Loader } from '../../components/Loader/Loader';
import { motion } from 'framer-motion';

import { CategoryBadge } from '../../ui/CategoryBadge/CategoryBadge';
import { ProductRating } from '../../ui/ProductRating/ProductRating';

const containerVariants = {
	visible: {
		transition: { staggerChildren: 0.05 },
	},
};

const blockVariants = {
	hidden: { opacity: 0, y: 20 },
	transition: { duration: 2, ease: 'easeOut' },
	visible: {
		opacity: 1,
		y: 0,
	},
};

const ProductDetail = () => {
	const { id } = useParams<{ id: string }>();
	const { product, loading, error } = useProductById(id || '');
	const { image, title, price, description, category, rating } = product || {};
	const navigate = useNavigate();

	return (
		<div className="product-detail">
			{loading && <Loader />}
			{error && <p>{error.message}</p>}
			{!loading && !error && (
				<motion.div
					className="product-detail__container"
					variants={containerVariants}
					initial="hidden"
					animate="visible"
				>
					<motion.div className="product-detail__header" variants={blockVariants}>
						<button
							type="button"
							className="product-detail__back-btn"
							onClick={() => navigate('/')}
						>
							←
						</button>
						<h1 className="product-detail__title">{title}</h1>
					</motion.div>
					<motion.div className="product-detail__cover" variants={blockVariants}>
						<img className="product-detail__image" src={image} alt={title} />
					</motion.div>
					<motion.div className="product-detail__content" variants={blockVariants}>
						<CategoryBadge category={category || ''} className='product-detail__category' />
						<p className="product-detail__description">{description}</p>
						<ProductRating className='product-detail__rating' rate={rating?.rate || 0} count={rating?.count || 0} />
						<p className="product-detail__price">${price?.toFixed(2)}</p>
					</motion.div>
				</motion.div>
			)}


		</div>
	)
}

export { ProductDetail };