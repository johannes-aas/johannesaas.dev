<script>
	import { Dialog } from 'bits-ui'
	import { themeIds, theme, setTheme } from '$lib/theme.svelte.js'
	import Button from '$lib/components/button.svelte'
	import Slider from '$lib/components/slider.svelte'
	import ThemeSwatch from '$lib/components/theme-swatch.svelte'
	import { ToggleGroupRoot, ToggleGroupItem } from '$lib/components/toggle-group'
	import {
		SelectRoot,
		SelectTrigger,
		SelectValue,
		SelectPortal,
		SelectContent,
		SelectItem
	} from '$lib/components/select'
	import { DialogRoot, DialogOverlay, DialogContent, DialogTitle } from '$lib/components/dialog'
	import Seo from '$lib/components/seo.svelte'
	import { m } from '$lib/paraglide/messages'

	const cards = [
		{ label: 'Body', name: 'body', bg: 'bg-body' },
		{ label: 'Panel', name: 'panel', bg: 'bg-panel' },
		{ label: 'Inset', name: 'inset', bg: 'bg-inset' }
	]

	const borderBgs = [
		{ label: 'Body', bg: 'bg-body' },
		{ label: 'Panel', bg: 'bg-panel' },
		{ label: 'Inset', bg: 'bg-inset' }
	]

	const borderTokens = [
		{ name: 'border-subtle', border: 'border-border-subtle' },
		{ name: 'border', border: 'border-border' },
		{ name: 'border-strong', border: 'border-border-strong' }
	]

	const fonts = [
		{ name: 'font-display', family: 'Playfair Display', font: 'font-display italic' },
		{ name: 'font-sans', family: 'Funnel Sans', font: 'font-sans' },
		{ name: 'font-mono', family: 'Geist Mono', font: 'font-mono' }
	]

	const textStyles = [
		{
			role: 'Page title',
			sample: 'Playfair Display Bold Italic 60',
			classes: 'font-display text-5xl leading-tight font-bold text-fg-strong italic md:text-6xl'
		},
		{
			role: 'Card title',
			sample: 'Funnel Sans Semibold 36',
			classes: 'text-3xl font-semibold text-fg-strong md:text-4xl'
		},
		{
			role: 'Section heading',
			sample: 'Funnel Sans Regular 24',
			classes: 'text-2xl font-normal text-fg-strong'
		},
		{ role: 'Body', sample: 'Funnel Sans Regular 16', classes: 'text-base leading-[1.6] text-fg' },
		{ role: 'Small', sample: 'Funnel Sans Regular 14', classes: 'text-sm text-fg-muted' },
		{
			role: 'Eyebrow',
			sample: 'Geist Mono Regular 12',
			classes: 'font-mono text-xs tracking-widest text-fg-muted uppercase'
		},
		{ role: 'Meta', sample: 'Geist Mono Regular 12', classes: 'font-mono text-xs text-fg-muted' }
	]

	let thickness = $state(1)
	let layerStep = $state(-0.02)
	let spreadMode = $state('follow')
	let blendMode = $state('normal')
	const blendOptions = [
		{ value: 'normal', label: 'Normal' },
		{ value: 'multiply', label: 'Multiply' },
		{ value: 'screen', label: 'Screen' },
		{ value: 'overlay', label: 'Overlay' }
	]
	let dialogOpen = $state(false)
	const groups = [
		{
			title: 'Backgrounds',
			tokens: [
				{ name: 'body', bg: 'bg-body' },
				{ name: 'body-hover', bg: 'bg-body-hover' },
				{ name: 'panel', bg: 'bg-panel' },
				{ name: 'inset', bg: 'bg-inset' },
				{ name: 'backdrop', bg: 'bg-backdrop' }
			]
		},
		{
			title: 'Text',
			tokens: [
				{ name: 'fg-strong', bg: 'bg-fg-strong' },
				{ name: 'fg', bg: 'bg-fg' },
				{ name: 'fg-muted', bg: 'bg-fg-muted' }
			]
		},
		{
			title: 'Borders',
			tokens: [
				{ name: 'border-subtle', bg: 'bg-border-subtle' },
				{ name: 'border', bg: 'bg-border' },
				{ name: 'border-strong', bg: 'bg-border-strong' }
			]
		},
		{
			title: 'Primary',
			tokens: [
				{ name: 'primary', bg: 'bg-primary' },
				{ name: 'primary-fg', bg: 'bg-primary-fg' },
				{ name: 'primary-text', bg: 'bg-primary-text' },
				{ name: 'primary-subtle', bg: 'bg-primary-subtle' }
			]
		},
		{
			title: 'Cursor',
			tokens: [
				{ name: 'cursor', bg: 'bg-cursor' },
				{ name: 'cursor-fg', bg: 'bg-cursor-fg' }
			]
		}
	]
</script>

<Seo title={m.meta_design_title()} description={m.meta_design_description()} />

{#snippet swatches()}
	{#each themeIds as id, i (id)}
		<ThemeSwatch
			{id}
			selected={i === theme.index}
			tabindex={0}
			aria-label="Theme {i + 1}"
			class={[
				'h-10 flex-1 sm:h-14 sm:w-24 sm:flex-none',
				i === theme.index ? 'border-border-strong' : 'hover:border-border'
			]}
			onclick={() => setTheme(i)}
		/>
	{/each}
{/snippet}

<div class="flex flex-col items-stretch sm:flex-row">
	<section
		class="min-w-0 flex-1 px-4 py-10 sm:px-10 sm:py-20 lg:px-[max(2.5rem,calc((100%-56rem)/2))]"
	>
		<h1 class="mb-10 text-6xl leading-tight font-bold">Design</h1>
		<div class="mb-10 sm:hidden">
			<h2 id="themes-heading-mobile" class="mb-4 text-2xl font-normal">Themes</h2>
			<div class="flex gap-2" role="radiogroup" aria-labelledby="themes-heading-mobile">
				{@render swatches()}
			</div>
		</div>
		<div class="flex flex-col gap-10">
			{#each groups as { title, tokens } (title)}
				<div>
					<h2 class="mb-4 text-2xl font-normal">{title}</h2>
					<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
						{#each tokens as { name, bg } (name)}
							<div class="overflow-hidden rounded-sm border border-border-subtle bg-panel">
								<!-- backdrop is translucent: show it over body (right) next to body alone (left) -->
								<div
									class={['h-24 border-b border-border-subtle', name === 'backdrop' && 'bg-body']}
								>
									<div class={['h-full', bg, name === 'backdrop' && 'ml-auto w-1/2']}></div>
								</div>
								<p class="px-3 py-2 font-mono text-sm text-fg-strong">{name}</p>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>
		<h2 class="mt-16 mb-4 text-2xl font-normal">Borders on backgrounds</h2>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			{#each borderBgs as { label, bg } (label)}
				<div class="flex flex-col gap-4">
					<p class="font-mono text-xs text-fg-muted">{label} · {bg}</p>
					{#each borderTokens as { name, border } (name)}
						<div class={['flex h-28 rounded-sm border p-3', bg, border]}>
							<div class={['flex flex-1 items-end rounded-sm border p-2', border]}>
								<p class="font-mono text-sm text-fg-strong">{name}</p>
							</div>
						</div>
					{/each}
				</div>
			{/each}
		</div>

		<h2 class="mt-16 mb-4 text-2xl font-normal">Text on backgrounds</h2>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each cards as { label, name, bg } (name)}
				<div class={['flex flex-col gap-2 rounded-sm border border-border-subtle p-6', bg]}>
					<p class="font-mono text-xs text-fg-muted">{label} · bg-{name}</p>
					<p class="text-2xl font-normal text-fg-strong">Heading in fg-strong</p>
					<p class="text-fg">Regular text in fg. The quick brown fox jumps over the lazy dog.</p>
					<p class="text-sm text-fg-muted">Muted text in fg-muted for captions and details.</p>
					<p class="text-primary-text">Link or accent in primary-text</p>
				</div>
			{/each}
			<div class="flex flex-col gap-2 rounded-sm bg-primary p-6">
				<p class="font-mono text-xs text-primary-fg">bg-primary</p>
				<p class="text-2xl font-normal text-primary-fg">Heading in primary-fg</p>
				<p class="text-primary-fg">
					Regular text in primary-fg. The quick brown fox jumps over the lazy dog.
				</p>
				<p class="text-sm text-primary-fg">Small text in primary-fg.</p>
			</div>
			<div class="flex flex-col gap-2 rounded-sm bg-cursor p-6">
				<p class="font-mono text-xs text-cursor-fg">bg-cursor</p>
				<p class="text-sm font-semibold tracking-widest text-cursor-fg">READ / COPIED</p>
			</div>
		</div>

		<h2 class="mt-16 mb-4 text-2xl font-normal">Typography</h2>
		<div class="grid gap-4 sm:grid-cols-3">
			{#each fonts as { name, family, font } (name)}
				<div class="flex flex-col gap-3 rounded-sm border border-border-subtle bg-panel p-6">
					<p class="font-mono text-xs text-fg-muted">{name}</p>
					<p class={['text-5xl text-fg-strong', font]}>Aa</p>
					<p class="text-sm text-fg">{family}</p>
				</div>
			{/each}
		</div>
		<div class="mt-4 rounded-sm border border-border-subtle">
			{#each textStyles as { role, sample, classes } (role)}
				<div class="flex flex-col gap-3 border-b border-border-subtle p-6 last:border-b-0">
					<p class="font-mono text-xs text-fg-muted">{role}</p>
					<p class={classes}>{sample}</p>
				</div>
			{/each}
		</div>

		<h2 class="mt-16 mb-4 text-2xl font-normal">Components</h2>
		<div class="grid gap-4 md:grid-cols-2">
			<div class="flex flex-col gap-3 rounded-sm border border-border-subtle bg-panel p-6">
				<p class="font-mono text-xs text-fg-muted">Panel · bg-panel</p>
				<h3 class="text-2xl font-normal text-fg-strong">Text, buttons and dialog</h3>
				<p class="text-fg">Regular text in fg, for articles and body copy.</p>
				<p class="text-sm text-fg-muted">Muted text in fg-muted for captions and details.</p>
				<div class="h-px bg-border-subtle"></div>
				<div class="flex flex-wrap gap-2">
					<Button variant="primary">Primary</Button>
					<Button variant="outline">Outlined</Button>
					<Button variant="outline" copy="johannes@example.com">Copy</Button>
					<Button variant="outline" onclick={() => (dialogOpen = true)}>Open dialog</Button>
				</div>
				<DialogRoot bind:open={dialogOpen}>
					<Dialog.Portal>
						<DialogOverlay />
						<DialogContent
							class="fixed top-1/2 left-1/2 flex w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 border border-border-subtle bg-panel p-6 shadow-lg"
						>
							<p class="font-mono text-xs text-fg-muted">Panel · bg-panel</p>
							<DialogTitle class="text-2xl font-normal text-fg-strong">Dialog</DialogTitle>
							<p class="text-fg">A panel on the backdrop, with the page blurred behind.</p>
							<p class="text-sm text-fg-muted">Click outside or press Escape to close.</p>
							<Button
								variant="outline"
								class="mt-2 self-start"
								onclick={() => (dialogOpen = false)}
							>
								Close
							</Button>
						</DialogContent>
					</Dialog.Portal>
				</DialogRoot>
			</div>

			<div class="flex flex-col gap-4 rounded-sm border border-border-subtle bg-panel p-6">
				<p class="font-mono text-xs text-fg-muted">Panel · bg-panel</p>
				<h3 class="text-2xl font-normal text-fg-strong">Controls</h3>
				<Slider
					label="Thickness"
					min={0.2}
					max={3}
					step={0.05}
					decimals={1}
					value={thickness}
					onchange={(v) => (thickness = v)}
					onreset={() => (thickness = 1)}
				/>
				<Slider
					label="Layer size step"
					min={-0.06}
					max={0.06}
					step={0.005}
					decimals={3}
					bipolar
					value={layerStep}
					onchange={(v) => (layerStep = v)}
					onreset={() => (layerStep = -0.02)}
				/>
				<div class="flex items-center gap-6">
					<span class="text-sm text-fg-muted">Spread</span>
					<ToggleGroupRoot
						label="Spread"
						value={spreadMode}
						onValueChange={(v) => (spreadMode = v)}
					>
						<ToggleGroupItem value="follow">Follow</ToggleGroupItem>
						<ToggleGroupItem value="avoid">Avoid</ToggleGroupItem>
					</ToggleGroupRoot>
				</div>
				<div class="flex items-center gap-6">
					<span class="text-sm text-fg-muted">Blend</span>
					<SelectRoot
						type="single"
						value={blendMode}
						onValueChange={(v) => (blendMode = v)}
						items={blendOptions}
					>
						<SelectTrigger aria-label="Blend" class="w-32">
							<SelectValue />
						</SelectTrigger>
						<SelectPortal>
							<SelectContent>
								{#each blendOptions as { value, label } (value)}
									<SelectItem {value} {label} />
								{/each}
							</SelectContent>
						</SelectPortal>
					</SelectRoot>
				</div>
			</div>
		</div>
	</section>
	<aside
		class="hidden w-[calc(9rem-2px)] flex-none border-l border-border-subtle pt-[calc(--spacing(30)+var(--text-6xl)*var(--leading-tight))] pb-20 sm:block"
	>
		<!-- header is 18 + 2px of grid lines -->
		<div class="sticky top-[calc(--spacing(18)+2px+--spacing(6))] flex flex-col items-center">
			<h2 id="themes-heading" class="mb-4 text-2xl font-normal">Themes</h2>
			<div
				class="flex flex-col items-center gap-3"
				role="radiogroup"
				aria-labelledby="themes-heading"
			>
				{@render swatches()}
			</div>
		</div>
	</aside>
</div>
