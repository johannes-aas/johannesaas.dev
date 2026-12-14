<script>
	import TintedImage from '$lib/components/tinted-image.svelte'
	import { cn } from '$lib/utils.js'

	let { src, alt, caption, tilt = 2, class: className, ...restProps } = $props()
</script>

<figure
	class={cn(
		'rotate-(--tilt) bg-white p-3 shadow-lg ring-1 ring-black/5 dark:bg-neutral-200',
		className
	)}
	style:--tilt="{tilt}deg"
	{...restProps}
>
	<TintedImage {src} {alt} class="aspect-square w-full rounded-none" />
	<figcaption
		class="-rotate-1 pt-4 pb-2 text-center font-hand text-base text-neutral-800 [word-spacing:0.25em]"
	>
		{caption}
	</figcaption>
</figure>
