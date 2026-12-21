<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right'
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right'
	import { m } from '$lib/paraglide/messages'
	import { resolve } from '$app/paths'
	import { localizeHref } from '$lib/paraglide/runtime'
	import { cn } from '$lib/utils.js'
	import Button from '$lib/components/button.svelte'

	let { title, caseStudyUrl, liveUrl, demoUrl, githubUrl, class: className } = $props()

	const links = $derived(
		[
			{ href: liveUrl, label: m.project_visit() },
			{ href: demoUrl, label: m.project_demo() },
			{ href: githubUrl, label: m.project_github() }
		].filter((link) => link.href)
	)
</script>

<div class={cn('flex flex-wrap items-center gap-4', className)}>
	{#each links as { href, label } (href)}
		<a
			{href}
			target="_blank"
			class="group/link inline-flex items-center gap-1 font-medium text-fg hover:text-fg-strong"
		>
			{label}
			<ArrowUpRight
				class="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
			/>
		</a>
	{/each}
	{#if caseStudyUrl}
		<!-- a button on touch, a plain link on cursor devices -->
		<Button
			variant="primary"
			href={resolve(localizeHref(caseStudyUrl))}
			aria-label="{m.project_read_more()}: {title}"
			class="group/more ml-auto fine-pointer:bg-transparent fine-pointer:p-0 fine-pointer:text-base fine-pointer:text-fg fine-pointer:hover:text-fg-strong fine-pointer:active:scale-none"
		>
			{m.project_read_more()}
			<ArrowRight class="size-4 transition-transform group-hover/more:translate-x-0.5" />
		</Button>
	{/if}
</div>
