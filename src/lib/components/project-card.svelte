<script>
	import GridCard from '$lib/components/grid-card.svelte'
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
		githubUrl
	} = $props()
</script>

<!-- cards are under 452px wide between md and 904px, so they share the compact spacing used below sm -->
<GridCard class="flex flex-col px-6 py-10 sm:max-md:px-10 md:max-[904px]:px-6">
	<!-- relative: the stretched link's overlay covers this area, not the card's padding -->
	<!-- isolate + -z-10 keep the masked (and zooming) image behind the text that overlaps its faded end -->
	<div
		class={[
			'group relative isolate flex flex-1 flex-col',
			(caseStudyUrl || liveUrl) && 'group/image'
		]}
	>
		<div
			class="relative -z-10 -mb-8 aspect-2/1 overflow-hidden rounded-sm border border-border-subtle mask-b-from-40% md:-mb-10"
		>
			<ProjectThumbnail {image} {imageDark} {imagePosition} />
		</div>

		<div
			class="flex flex-1 flex-col px-4 min-[904px]:px-10 min-[904px]:pb-4 sm:max-md:px-10 sm:max-md:pb-4"
		>
			<h3 class="mb-3 text-3xl font-semibold text-fg-strong md:text-4xl">{title}</h3>
			<p class="mb-6 text-fg-muted">{description}</p>

			<ProjectLinks {title} {caseStudyUrl} {liveUrl} {demoUrl} {githubUrl} class="mt-auto" />
		</div>
	</div>
</GridCard>
