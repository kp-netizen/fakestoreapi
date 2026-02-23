import './ProductsList.scss';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../../components/Card/Card';
import type { Product } from '../../../types/Product';

const listVariants = {
	visible: {
		transition: { staggerChildren: 0.05 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	transition: { duration: 2, ease: 'easeOut' },
	visible: {
		opacity: 1,
		y: 0,
	},

};
const ProductsList = ({ products }: { products: Product[] }) => {
	return (
		<motion.ul
			// key={loading ? 'loading' : 'ready'}
			className="products-list"
			initial="hidden"
			animate="visible"
			variants={listVariants}
		>
			<AnimatePresence mode="popLayout">
				{products.map((card) => (
					<motion.li
						className="products-list__card"
						key={card.id}
						variants={itemVariants}
						layout
					>
						<Card key={card.id} card={card} />
					</motion.li>
				))}
			</AnimatePresence>
		</motion.ul>
	);
};

export { ProductsList };