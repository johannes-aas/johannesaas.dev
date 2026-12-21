<script>
	import { resolve } from '$app/paths'
	import { localizeHref } from '$lib/paraglide/runtime'
	import ProjectLinks from '$lib/components/project-links.svelte'
	import ProjectThumbnail from '$lib/components/project-thumbnail.svelte'

	let {
		title,
		description,
		image,
		imageDark,
		imagePosition,
		caseStudyUrl,
		liveUrl,
		demoUrl,
		githubUrl,
		dimmed = false
	} = $props()

	const fade = $derived([
		'transition-opacity duration-500 ease-out group-focus-within:opacity-100 motion-reduce:transition-none fine-pointer:group-hover:opacity-100',
		dimmed && 'opacity-25'
	])

	const imageLink = $derived(
		caseStudyUrl
			? { href: resolve(localizeHref(caseStudyUrl)), 'data-cursor': 'read' }
			: { href: liveUrl, target: '_blank' }
	)
</script>

<article
	class="group relative grid gap-6 border-b border-border-subtle px-6 pt-6 pb-10 sm:px-10 sm:pt-10 md:grid-cols-2 md:gap-10 lg:grid-cols-12"
>
	<div class={['flex flex-col lg:col-span-5', fade]}>
		<h3 class="mb-3 text-3xl font-semibold text-fg-strong md:-mt-1 md:text-4xl">{title}</h3>
		<p class="mb-8 max-w-sm text-fg-muted">{description}</p>

		<ProjectLinks {title} {caseStudyUrl} {liveUrl} {demoUrl} {githubUrl} class="mt-auto" />
	</div>
	<a
		{...imageLink}
		tabindex="-1"
		aria-hidden="true"
		class={[
			'group/image pointer-events-none relative block aspect-5/3 self-start overflow-hidden rounded-sm border border-border-subtle max-md:order-first md:max-lg:aspect-4/3 lg:col-span-7 fine-pointer:pointer-events-auto',
			fade
		]}
	>
		<ProjectThumbnail {image} {imageDark} {imagePosition} />
	</a>
</article>
