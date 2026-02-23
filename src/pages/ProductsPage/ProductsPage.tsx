import './ProductsPage.scss';
import { useProducts } from '../../hooks/useProducts';
import { Filter } from '../../components/Filter/Filter';
import { Loader } from '../../components/Loader/Loader';
import { useState } from 'react';
import { ProductsList } from './components/ProductsList';


const ProductsPage = () => {
	const [category, setCategory] = useState<string>('');
	const { products, loading, error } = useProducts(category);

	return (
		<div className="products-page">
			<div className="products-page__header">
				<h3 className="products-page__title">Каталог товаров</h3>
			</div>
			<section className="products-page__section">
				<div className="products-page__filters">
					<Filter onCategoryChange={setCategory} category={category} />
				</div>
				<div className="products-page__content">
					{loading && <Loader />}
					{error && (
						<p className="products-page__error">
							{error.message}
						</p>
					)}
					{!loading && !error && (
						<ProductsList products={products} />
					)}

					{!loading && !error && products.length === 0 && (
						<p className="products-page__empty">
							Товары не найдены
						</p>
					)}
				</div>
			</section>
		</div>
	)
}

export { ProductsPage };