import { useState, useEffect } from 'react';
import { getUsersId } from '../api/auth';
import type { User } from '../types/User';


const useUser = (id: number) => {
	const [userdata, setUserdata] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let cancelled = false;
		const fetchCategoryList = async () => {
			setLoading(true);
			setError(null);
			try {
				const data = await getUsersId(id);
				if (!cancelled) {
					setUserdata(data as User);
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
	}, [id]);

	return { userdata, loading, error };
};
export { useUser };