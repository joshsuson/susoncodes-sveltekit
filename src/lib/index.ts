// place files you want to import through the `$lib` alias in this folder.
export { default as Footer } from './components/Footer.svelte';

export function formatDate(dateString: string) {
	const date = new Date(dateString);
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	const year = date.getFullYear();
	return `${month}/${day}/${year}`;
}
