<script>
	import { getPosts } from '$lib/posts/index.js'
	import { page } from '$app/state'
	import { format } from 'date-fns'
	import BlogLayout from '$lib/components/blog-layout.svelte'
	import Seo from '$lib/components/seo.svelte'
	import { getLocale } from '$lib/paraglide/runtime'
	import { SITE_NAME, SITE_URL, absoluteUrl } from '$lib/site.js'

	const post = $derived(getPosts().find((p) => p.slug === page.params.slug))
	const Component = $derived(post.component)
	const published = $derived(format(post.meta.date, 'yyyy-MM-dd'))

	const article = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.meta.title,
		description: post.meta.description,
		datePublished: published,
		inLanguage: getLocale(),
		url: absoluteUrl(page.url.pathname),
		image: post.meta.cover && absoluteUrl(post.meta.cover),
		author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL }
	})
</script>

<Seo
	title={post.meta.title}
	description={post.meta.description}
	image={post.meta.cover}
	type="article"
	{published}
	schema={article}
/>

<BlogLayout date={post.meta.date}>
	<Component />
</BlogLayout>
