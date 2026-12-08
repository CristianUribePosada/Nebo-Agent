<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import logo from '#lib/assets/favicon.svg';
	import { getTranslations } from '#lib/i18n';
	import { appStore } from '#lib/store.svelte';

	interface Props {
		isOpen: boolean;
		isCollapsed: boolean;
		onClose: () => void;
		onToggleCollapse: () => void;
		onOpenSettings: () => void;
	}

	let { isOpen, isCollapsed, onClose, onToggleCollapse, onOpenSettings }: Props = $props();
	let t = $derived(getTranslations(appStore.language));

	function handleNewChat() {
		appStore.createNewChat();
		onClose();
		goto(resolve('/'));
	}

	function handleSelectChat(chatId: string) {
		appStore.selectChat(chatId);
		onClose();
		goto(resolve('/'));
	}

	function handleDeleteChat(event: MouseEvent, chatId: string) {
		event.stopPropagation();
		appStore.deleteChat(chatId);
	}
</script>

{#if isOpen}
	<div class="sidebar-backdrop" onclick={onClose} aria-hidden="true"></div>
{/if}

<aside class="sidebar" class:is-open={isOpen} class:is-collapsed={isCollapsed} aria-label="Sidebar">
	<div class="sidebar-logo-row">
		<a href={resolve('/')} class="sidebar-brand" onclick={onClose}>
			<img src={logo} alt="Nebo Agent" class="sidebar-logo" />
			<span class="sidebar-brand-name">Nebo Agent</span>
		</a>
		<button
			type="button"
			class="sidebar-collapse-btn"
			onclick={onToggleCollapse}
			aria-label={t.toggleSidebar}
			title={t.toggleSidebar}
		>
			<svg
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<rect x="3" y="3" width="18" height="18" rx="2" />
				<path d="M9 3v18" />
			</svg>
		</button>
		<button type="button" class="sidebar-close-btn" onclick={onClose} aria-label={t.closeMenu}>
			<svg
				width="20"
				height="20"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<path d="M18 6L6 18M6 6l12 12" />
			</svg>
		</button>
	</div>

	<div class="sidebar-actions">
		<button type="button" class="sidebar-action-btn is-primary" onclick={handleNewChat}>
			<svg
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<path d="M12 5v14M5 12h14" />
			</svg>
			<span>{t.newChat}</span>
		</button>

		<button type="button" class="sidebar-action-btn" onclick={onOpenSettings}>
			<svg
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<circle cx="12" cy="12" r="3" />
				<path
					d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
				/>
			</svg>
			<span>{t.settings}</span>
		</button>
	</div>

	<div class="sidebar-section-label">{t.chatsHeader}</div>

	<nav class="sidebar-chat-list" aria-label={t.chatsHeader}>
		{#if appStore.chats.length === 0}
			<p class="sidebar-empty-chats">{t.noChats}</p>
		{:else}
			{#each appStore.chats as chat (chat.id)}
				<div class="sidebar-chat-item" class:is-active={chat.id === appStore.activeChatId}>
					<button
						type="button"
						class="sidebar-chat-select"
						onclick={() => handleSelectChat(chat.id)}
						title={chat.title || t.newChat}
					>
						{chat.title || t.newChat}
					</button>
					<button
						type="button"
						class="sidebar-chat-delete"
						onclick={(e) => handleDeleteChat(e, chat.id)}
						aria-label={t.deleteChat}
						title={t.deleteChat}
					>
						<svg
							width="15"
							height="15"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
						</svg>
					</button>
				</div>
			{/each}
		{/if}
	</nav>
</aside>
