<script lang="ts">
	import { resolve } from '$app/paths';
	import { getTranslations } from '#lib/i18n';
	import { appStore } from '#lib/store.svelte';

	let t = $derived(getTranslations(appStore.language));
</script>

<section class="about-page" aria-labelledby="about-heading">
	<div class="about-container">
		<a href={resolve('/')} class="about-back-btn">
			<svg
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<path d="M19 12H5M12 19l-7-7 7-7" />
			</svg>
			<span>{t.backToChat}</span>
		</a>

		<article class="about-card">
			<h1 id="about-heading" class="about-title">{t.aboutTitle}</h1>
			<p class="about-lead">{t.aboutLead}</p>
			<p class="about-description">{t.aboutDescription}</p>

			<h2 class="about-subtitle">{t.aboutTechTitle}</h2>
			<ul class="about-list">
				{#each t.aboutTechItems as item (item)}
					<li>{item}</li>
				{/each}
			</ul>

			<footer class="about-footer">
				{t.aboutAuthorLabel}: <strong>{t.aboutAuthorName}</strong>
			</footer>
		</article>
	</div>
</section>
