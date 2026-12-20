<script>
	import { Select } from 'bits-ui'
	import ChevronDown from '@lucide/svelte/icons/chevron-down'
	import { cn } from '$lib/utils.js'

	let { ref = $bindable(null), class: className, children, ...restProps } = $props()
</script>

<Select.Trigger
	bind:ref
	class={cn(
		'group inline-flex items-center justify-between gap-2 rounded-sm bg-inset py-1 pr-2 pl-3 text-sm text-fg transition-colors duration-200 hover:text-fg-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-[state=open]:text-fg-strong',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<ChevronDown
		class="size-4 shrink-0 text-fg-muted transition-[color,rotate] duration-200 group-hover:text-fg-strong group-data-[state=open]:rotate-180 group-data-[state=open]:text-fg-strong"
	/>
</Select.Trigger>
