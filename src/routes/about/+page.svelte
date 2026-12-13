<script>
	import TintedImage from '$lib/components/tinted-image.svelte'
	import Seo from '$lib/components/seo.svelte'
	import { m } from '$lib/paraglide/messages'

	const links = {
		online: 'https://online.ntnu.no/',
		login: 'https://login.no'
	}

	const background = $derived(m.about_background.parts())
</script>

<Seo title={m.about_title()} description={m.meta_about_description()} />

<section class="mx-auto max-w-4xl px-4 py-20">
	<div class="mx-auto flex flex-col items-center gap-20 md:flex-row">
		<div>
			<h1 class="mb-6 text-6xl font-bold">{m.about_title()}</h1>
			<div class="flex max-w-md flex-col gap-4 text-fg">
				<p>{m.about_bio()}</p>
				<p>
					{#each background as { value }, i (i)}
						{@const previous = background[i - 1]}
						{@const href = previous?.type === 'markup-start' && links[previous.name]}
						{#if href}
							<a
								{href}
								target="_blank"
								rel="noopener noreferrer"
								class="font-medium text-fg-strong underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary-text hover:decoration-current"
							>
								{value}
							</a>
						{:else}
							{value}
						{/if}
					{/each}
				</p>
			</div>
		</div>
		<div>
			<TintedImage
				src="/images/johannes.jpeg"
				alt={m.about_photo_alt()}
				class="size-80 border border-border"
			/>
		</div>
	</div>
</section>
