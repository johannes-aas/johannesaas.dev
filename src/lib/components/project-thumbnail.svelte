<script>
	// zooms while a `group/image` parent is hovered
	let { image, imageDark, imagePosition = 'top' } = $props()
</script>

{#snippet thumbnail(src, className)}
	<img
		{src}
		alt=""
		loading="lazy"
		decoding="async"
		style:--image-position={imagePosition}
		class={[
			'size-full object-cover object-(--image-position) transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-105',
			className
		]}
	/>
{/snippet}

{#if imageDark}
	{@render thumbnail(image, 'dark:hidden')}
	{@render thumbnail(imageDark, 'hidden dark:block')}
{:else}
	{@render thumbnail(image)}
{/if}
