<script>
	import HeroSection from '$lib/components/hero-section/hero-section.svelte'
	import GridLine from '$lib/components/grid-line.svelte'
	import SelectedWorks from '$lib/components/selected-works.svelte'
	import ContributionGraph from '$lib/components/contribution-graph.svelte'
	import Seo from '$lib/components/seo.svelte'
	import { m } from '$lib/paraglide/messages'
	import { SITE_NAME, SITE_URL, absoluteUrl, socials } from '$lib/site.js'

	const role = $derived(m.hero_role_top() + m.hero_role_bottom())
	const schema = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				name: SITE_NAME,
				url: SITE_URL
			},
			{
				'@type': 'Person',
				name: SITE_NAME,
				alternateName: 'Johannes Hansen Aas',
				url: SITE_URL,
				image: absoluteUrl('/images/johannes.jpeg'),
				jobTitle: role,
				sameAs: Object.values(socials)
			}
		]
	})
</script>

<Seo tagline={role} description={m.meta_home_description()} {schema} />

<div class="motion-safe:animate-hero-drift">
	<HeroSection />
</div>

<GridLine />

<div class="relative z-99 bg-body">
	<SelectedWorks />
	<ContributionGraph />
</div>
