// utils/api.ts
export async function apiFetch(url: string, options: RequestInit = {}) {
	const token = localStorage.getItem('xrun_token');

	const headers = {
		'Content-Type': 'application/json',
		...(token ? { Authorization: `Bearer ${token}` } : {}),
		...(options.headers || {}),
	};

	const response = await fetch(url, {
		...options,
		headers,
	});

	if (!response.ok) {
		const error = await response.text();
		throw new Error(error || 'Erro na requisição');
	}

	return response.json();
}