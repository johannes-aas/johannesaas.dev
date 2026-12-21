import { locales } from '$lib/paraglide/runtime'
import { isNoindex, localizedUrl } from '$lib/site.js'

export const prerender = true

const pages = Object.keys(import.meta.glob('/src/routes/**/+page.svelte'))
	.filter((file) => !file.includes('['))
	.map((file) => file.replace('/src/routes', '').replace(/\/?\+page\.svelte$/, '') || '/')
	.filter((path) => !isNoindex(path))

export function GET() {
	const urls = locales.flatMap((locale) => pages.map((path) => localizedUrl(path, locale)))

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `\t<url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } })
}
