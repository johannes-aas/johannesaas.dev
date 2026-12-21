<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right'
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right'
	import { m } from '$lib/paraglide/messages'
	import { resolve } from '$app/paths'
	import { localizeHref } from '$lib/paraglide/runtime'
	import { cn } from '$lib/utils.js'
	import Button from '$lib/components/button.svelte'

	let { title, caseStudyUrl, liveUrl, demoUrl, githubUrl, class: className } = $props()

	// on cursor devices the case study link, or else the live site link, covers the nearest `group relative` parent
	const links = $derived(
		[
			{ href: liveUrl, label: m.project_visit(), stretched: !caseStudyUrl },
			{ href: demoUrl, label: m.project_demo() },
			{ href: githubUrl, label: m.project_github() }
		].filter((link) => link.href)
	)
</script>

<div class={cn('flex flex-wrap items-center gap-4', className)}>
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
