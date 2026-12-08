<script lang="ts">
	import { getTranslations } from '#lib/i18n';
	import { renderMarkdown } from '#lib/markdown';
	import { appStore } from '#lib/store.svelte';
	import type { Message } from '#lib/types';

	interface Props {
		message: Message;
	}

	let { message }: Props = $props();
	let t = $derived(getTranslations(appStore.language));
	let renderedHtml = $derived(
		message.role === 'model' && !message.isError ? renderMarkdown(message.text) : ''
	);
</script>

<div
	class="message-row"
	class:is-user={message.role === 'user'}
	class:is-model={message.role === 'model'}
	class:is-error={message.isError}
>
	<div class="message-bubble">
		{#if message.role === 'model' && !message.isError}
			<div class="markdown-body">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html renderedHtml}
			</div>
		{:else}
			{message.text}
		{/if}
	</div>

	{#if message.role === 'model' && message.fuentes && message.fuentes.length > 0}
		<div class="message-sources">
			<span class="message-sources-label">{t.sourcesLabel}</span>
			{#each message.fuentes as fuente (fuente)}
				<span class="source-chip">
					<svg
						width="13"
						height="13"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
						<path d="M14 2v6h6" />
					</svg>
					<span>{fuente}</span>
				</span>
			{/each}
		</div>
	{/if}
</div>
