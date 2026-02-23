
const BASE_URL = 'https://fakestoreapi.com'


/**
 * Универсальная функция для выполнения запросов.
 * @template T Ожидаемый тип возвращаемых данных
 * @param endpoint Путь запроса (например, '/products')
 * @param options Настройки запроса (метод, заголовки, тело и т.д.)
 * @returns Promise с типизированными данными
 */


const fetchApi = async <T>(endpoint: string, options?: RequestInit): Promise<T> => {
	const response = await fetch(`${BASE_URL}${endpoint}`, options);

	if (!response.ok) {
		throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
	}

	return response.json();
};

export { fetchApi };