<script>
	import { resolve } from '$app/paths'
	import { localizeHref } from '$lib/paraglide/runtime'
	import { cn } from '$lib/utils.js'

	let {
		image,
		imageDark,
		imagePosition = 'top',
		caseStudyUrl,
		liveUrl,
		class: className
	} = $props()

	// the case study, or else the live site. It repeats the Read more or Visit link, so it stays
	// out of the tab order and the accessibility tree
	const link = $derived(
		caseStudyUrl
			? { href: resolve(localizeHref(caseStudyUrl)), 'data-cursor': 'read' }
			: liveUrl && { href: liveUrl, target: '_blank', rel: 'noopener noreferrer' }
	)
</script>

{#snippet thumbnail(src, hidden)}
	<img
		{src}
		alt=""
		loading="lazy"
		decoding="async"
		style:--image-position={imagePosition}
		class={[
			'size-full object-cover object-(--image-position)',
			link && 'transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-105',
			hidden
		]}
	/>
{/snippet}

<svelte:element
	this={link ? 'a' : 'div'}
	{...link}
	tabindex={link ? -1 : undefined}
	aria-hidden={link ? 'true' : undefined}
	class={cn('group/image block overflow-hidden', className)}
>
	{#if imageDark}
		{@render thumbnail(image, 'dark:hidden')}
		{@render thumbnail(imageDark, 'hidden dark:block')}
	{:else}
		{@render thumbnail(image)}
	{/if}
</svelte:element>
