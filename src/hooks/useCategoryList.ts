import { useState, useEffect } from 'react';
import { getAllCategories } from '../api/products';

const useCategoryList = () => {
	const [categoryList, setCategoryList] = useState<string[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let cancelled = false;
		const fetchCategoryList = async () => {
			setLoading(true);
			setError(null);
			try {
				const data = await getAllCategories();
				if (!cancelled) {
					setCategoryList(data);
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
		fetchCategoryList();
		return () => {
			cancelled = true;
		};
	}, []);

	return { categoryList, loading, error };
};

export { useCategoryList };
