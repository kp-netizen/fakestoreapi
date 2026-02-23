import { useState, useEffect } from 'react';
import { getAllProducts, getProductsInCategory, getProductById } from '../api/products';
import type { Product } from '../types/Product';




/**
 * Загружает товары: все — если category пустая, иначе — по категории.
 * @param category — строка категории или '' для всех товаров
 */
const useProducts = (category: string = '') => {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let cancelled = false;

		const fetchProducts = async () => {
			setLoading(true);
			setError(null);
			try {
				const data = category
					? await getProductsInCategory(category)
					: await getAllProducts();
				if (!cancelled) {
					setProducts(data);
				}
			} catch (err) {
				if (!cancelled) {
					setError(err instanceof Error ? err : new Error(String(err)));
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		fetchProducts();
		return () => {
			cancelled = true;
		};
	}, [category]);

	return { products, loading, error };
};

const useProductById = (id: string) => {
	const [product, setProduct] = useState<Product | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let cancelled = false;

		const fetchProduct = async () => {
			setLoading(true);
			setError(null);
			try {
				const data = await getProductById(id);
				if (!cancelled) {
					setProduct(data);
				}
			} catch (err) {
				if (!cancelled) {
					setError(err instanceof Error ? err : new Error(String(err)));
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		fetchProduct();
		return () => {
			cancelled = true;
		};
	}, [id]);

	return { product, loading, error };
};



export { useProducts, useProductById };

