<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right'
	import { resolve } from '$app/paths'
	import { localizeHref } from '$lib/paraglide/runtime'
	import { m } from '$lib/paraglide/messages'
	import { getSelectedWorks } from '$lib/projects.js'
	import ProjectRow from '$lib/components/project-row.svelte'
	import PageHeading from '$lib/components/page-heading.svelte'

	const projects = getSelectedWorks()

	let list
	// the project in view, the others are dimmed. null until mounted, so nothing is dimmed without JS
	let active = $state(null)

	// a row counts as reached once its top passes the middle of the viewport; the last one reached is active
	$effect(() => {
		const rows = [...list.children]
		const reached = rows.map(() => false)
		const observer = new IntersectionObserver(
			(entries) => {
				for (const { target, isIntersecting } of entries) {
					reached[rows.indexOf(target)] = isIntersecting
				}
				active = Math.max(0, reached.lastIndexOf(true))
			},
			{ rootMargin: '99999px 0px -50% 0px' }
		)
		rows.forEach((row) => observer.observe(row))
		return () => observer.disconnect()
	})
</script>

{#snippet seeAll(className)}
	<a
		href={resolve(localizeHref('/projects'))}
		class={['group flex-none items-center gap-1.5 text-fg hover:text-fg-strong', className]}
	>
		{m.selected_works_see_all()}
		<ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
	</a>
{/snippet}

<div
	class="flex items-baseline-last justify-between gap-6 border-b border-border-subtle pr-6 sm:pr-10"
>
	<PageHeading
		level={2}
		class="border-b-0 px-6 pt-18 pb-4 text-2xl font-normal sm:px-10 md:pt-24 md:pb-6 md:text-2xl"
	>
		{m.selected_works_title()}
	</PageHeading>
	{@render seeAll('hidden md:inline-flex')}
</div>

<div bind:this={list} class="md:mb-32">
	{#each projects as project, i (project.slug)}
		<ProjectRow {...project} dimmed={active !== null && active !== i} />
	{/each}
</div>

<div class="mb-32 flex justify-end px-6 pt-8 sm:px-10 md:hidden">
	{@render seeAll('inline-flex')}
</div>
