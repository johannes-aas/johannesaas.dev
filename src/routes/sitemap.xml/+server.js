import { format } from 'date-fns'
import { getPosts } from '$lib/posts/index.js'
import { locales } from '$lib/paraglide/runtime'
import { localizedUrl } from '$lib/site.js'

export const prerender = true

const pages = Object.keys(import.meta.glob('/src/routes/**/+page.svelte'))
	.filter((file) => !file.includes('['))
	.map((file) => file.replace('/src/routes', '').replace(/\/?\+page\.svelte$/, '') || '/')

export function GET() {
	const urls = locales.flatMap((locale) => [
		...pages.map((path) => ({ loc: localizedUrl(path, locale) })),
		...getPosts(locale).map(({ slug, meta }) => ({
			loc: localizedUrl(`/blog/${slug}`, locale),
			lastmod: format(meta.date, 'yyyy-MM-dd')
		}))
	])

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		({ loc, lastmod }) =>
			`\t<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
	)
	.join('\n')}
</urlset>`

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } })
}
