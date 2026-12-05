<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right'
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right'
	import { m } from '$lib/paraglide/messages'
	import { resolve } from '$app/paths'
	import { localizeHref } from '$lib/paraglide/runtime'
	import GridCard from '$lib/components/grid-card.svelte'
	import Button from '$lib/components/button.svelte'

	let {
		title,
		description,
		image,
		imageDark,
		imagePosition = 'top',
		caseStudyUrl,
		liveUrl,
		demoUrl,
		githubUrl
	} = $props()

	// on cursor devices the case study link, or else the live site link, covers the image and content
	const links = $derived(
		[
			{ href: liveUrl, label: m.project_visit(), stretched: !caseStudyUrl },
			{ href: demoUrl, label: m.project_demo() },
			{ href: githubUrl, label: m.project_github() }
		].filter((link) => link.href)
	)
</script>

{#snippet thumbnail(src, className)}
	<img
		{src}
		alt=""
		loading="lazy"
		decoding="async"
		class={[
			'size-full object-cover object-(--image-position)',
			(caseStudyUrl || liveUrl) &&
				'transition-transform duration-700 ease-out motion-safe:group-hover:scale-105',
			className
		]}
	/>
{/snippet}

<!-- cards are under 452px wide between md and 904px, so they share the compact spacing used below sm -->
<GridCard class="flex flex-col px-6 py-10 sm:max-md:px-10 md:max-[904px]:px-6">
	<!-- relative: the stretched link's overlay covers this area, not the card's padding -->
	<!-- isolate + -z-10 keep the masked (and zooming) image behind the text that overlaps its faded end -->
	<div class="group relative isolate flex flex-1 flex-col">
		<div
			style:--image-position={imagePosition}
			class="relative -z-10 -mb-8 aspect-2/1 overflow-hidden rounded-sm border border-border-subtle mask-b-from-40% md:-mb-10"
		>
			{#if imageDark}
				{@render thumbnail(image, 'dark:hidden')}
				{@render thumbnail(imageDark, 'hidden dark:block')}
			{:else}
				{@render thumbnail(image)}
			{/if}
		</div>

		<div
			class="flex flex-1 flex-col px-4 min-[904px]:px-10 min-[904px]:pb-4 sm:max-md:px-10 sm:max-md:pb-4"
		>
			<h3 class="mb-3 text-3xl font-semibold text-fg-strong md:text-4xl">{title}</h3>
			<p class="mb-6 text-fg-muted">{description}</p>

			<div class="mt-auto flex flex-wrap items-center gap-4">
				{#each links as { href, label, stretched } (href)}
					<a
						{href}
						target="_blank"
						class={[
							'group/link inline-flex items-center gap-1 font-medium text-fg hover:text-fg-strong',
							stretched ? 'fine-pointer:after:absolute fine-pointer:after:inset-0' : 'relative z-10'
						]}
					>
						{label}
						<ArrowUpRight
							class="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
						/>
					</a>
				{/each}
				{#if caseStudyUrl}
					<!-- on cursor devices this is a plain link; after:inset-0 stretches it over the image and content, below the external links -->
					<!-- active:scale-none: any scale makes the link the containing block, shrinking the overlay mid-click -->
					<Button
						variant="primary"
						href={resolve(localizeHref(caseStudyUrl))}
						data-cursor="read"
						aria-label="{m.project_read_more()}: {title}"
						class="ml-auto fine-pointer:bg-transparent fine-pointer:p-0 fine-pointer:text-base fine-pointer:text-fg fine-pointer:after:absolute fine-pointer:after:inset-0 fine-pointer:hover:text-fg-strong fine-pointer:active:scale-none"
					>
						{m.project_read_more()}
						<ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
					</Button>
				{/if}
			</div>
		</div>
	</div>
</GridCard>
