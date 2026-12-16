//import adapter from '@sveltejs/adapter-auto';
// import adapter from '@sveltejs/adapter-netlify';
import adapterNode from '@sveltejs/adapter-node';
import adapterVercel from '@sveltejs/adapter-vercel';
// import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
// import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		// Di Vercel (env VERCEL diset otomatis saat build) pakai adapter-vercel,
		// selain itu pakai adapter-node (output ke folder build/, jalankan dengan `npm start`).
		adapter: process.env.VERCEL ? adapterVercel() : adapterNode({ out: 'build' }),
		paths: {
			base: ''
		},
		alias: {
			'@/*': './src/lib/*',
			$appCss: 'src/app.css'
		}
	}
};

export default config;
