import type { Product } from '../types/Product';
import { fetchApi } from './client';


const getAllProducts = async (): Promise<Product[]> => {
	return fetchApi<Product[]>('/products');
};

const getProductsInCategory = async (category: string): Promise<Product[]> => {
	return fetchApi<Product[]>(`/products/category/${category}`);
};

const getAllCategories = async (): Promise<string[]> => {
	return fetchApi<string[]>('/products/categories');
};

const getProductById = async (id: string): Promise<Product> => {
	return fetchApi<Product>(`/products/${id}`);
};



export { getAllProducts, getProductsInCategory, getAllCategories, getProductById };