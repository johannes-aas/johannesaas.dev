<script>
	import { page } from '$app/state'
	import { deLocalizeHref, getLocale, locales, baseLocale } from '$lib/paraglide/runtime'
	import { SITE_NAME, absoluteUrl, isNoindex, localizedUrl } from '$lib/site.js'

	const DEFAULT_IMAGE = '/images/og-default.png'
	const ogLocales = { no: 'nb_NO', en: 'en_US' }

	let { title, tagline, description, image, type = 'website', published, schema } = $props()

	const fullTitle = $derived([title, SITE_NAME, tagline].filter(Boolean).join(' · '))
	const path = $derived(deLocalizeHref(page.url.pathname))
	const noindex = $derived(isNoindex(path))
	const alternates = $derived(
		locales.map((locale) => ({ locale, href: localizedUrl(path, locale) }))
	)
	const jsonLd = $derived(
		schema &&
			`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</` +
				'script>'
	)
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={absoluteUrl(page.url.pathname)} />
		{#each alternates as { locale, href } (locale)}
			<link rel="alternate" hreflang={locale} {href} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={localizedUrl(path, baseLocale)} />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:url" content={absoluteUrl(page.url.pathname)} />
	<meta property="og:title" content={title ?? fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:locale" content={ogLocales[getLocale()]} />
	<meta property="og:image" content={absoluteUrl(image ?? DEFAULT_IMAGE)} />
	{#if !image}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	{#if published}
		<meta property="article:published_time" content={published} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />

	{#if jsonLd}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- serialized and escaped above -->
		{@html jsonLd}
	{/if}
</svelte:head>
