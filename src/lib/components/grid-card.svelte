<script>
	import { cn } from '$lib/utils.js'

	let { href, class: className, children, ...restProps } = $props()
</script>

<!-- -mt-px / md:even:-ml-px collapse neighbouring borders -->
<svelte:element
	this={href ? 'a' : 'div'}
	{href}
	class={cn(
		'relative -mt-px block border border-border-subtle p-8 md:p-10 md:even:-ml-px',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
