interface Geolocation {
	lat: string;
	long: string;
}

interface Address {
	geolocation: Geolocation;
	city: string;
	street: string;
	number: number;
	zipcode: string;
}

interface Name {
	firstname: string;
	lastname: string;
}

interface User {
	id: number;
	email: string;
	username: string;
	password: string;
	name: Name;
	address: Address;
	phone: string;
}

export type { User };