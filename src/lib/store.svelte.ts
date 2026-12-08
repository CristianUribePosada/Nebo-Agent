import { browser } from '$app/environment';
import type { Chat, Language, Message, Theme } from './types';

const STORAGE_KEYS = {
	CHATS: 'nebo_chats_v1',
	ACTIVE_CHAT_ID: 'nebo_active_chat_id_v1',
	LANGUAGE: 'nebo_language_v1',
	THEME: 'nebo_theme_v1'
} as const;

function createId(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}
	return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function generateTitle(firstMessage: string): string {
	const cleaned = firstMessage.trim().replace(/\s+/g, ' ');
	if (cleaned.length <= 36) return cleaned;
	return `${cleaned.slice(0, 36).trimEnd()}…`;
}

function loadFromStorage<T>(key: string, fallback: T): T {
	if (!browser) return fallback;
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return fallback;
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

function saveToStorage<T>(key: string, value: T): void {
	if (!browser) return;
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Ignore storage quota or private mode errors
	}
}

class AppStore {
	chats = $state<Chat[]>([]);
	activeChatId = $state<string | null>(null);
	language = $state<Language>('es');
	theme = $state<Theme>('light');
	isLoading = $state<boolean>(false);
	isTyping = $state<boolean>(false);

	activeChat = $derived<Chat | null>(this.chats.find((c) => c.id === this.activeChatId) ?? null);

	constructor() {
		if (browser) {
			this.chats = loadFromStorage<Chat[]>(STORAGE_KEYS.CHATS, []);
			const savedActiveId = loadFromStorage<string | null>(STORAGE_KEYS.ACTIVE_CHAT_ID, null);
			if (savedActiveId && this.chats.some((c) => c.id === savedActiveId)) {
				this.activeChatId = savedActiveId;
			} else if (this.chats.length > 0) {
				this.activeChatId = this.chats[0].id;
			}

			const savedLang = loadFromStorage<Language>(STORAGE_KEYS.LANGUAGE, 'es');
			this.language = savedLang === 'en' ? 'en' : 'es';

			const savedTheme = loadFromStorage<Theme>(STORAGE_KEYS.THEME, 'light');
			this.theme = savedTheme === 'dark' ? 'dark' : 'light';
		}
	}

	private persistChats(): void {
		saveToStorage(STORAGE_KEYS.CHATS, this.chats);
		saveToStorage(STORAGE_KEYS.ACTIVE_CHAT_ID, this.activeChatId);
	}

	setLanguage(lang: Language): void {
		this.language = lang;
		saveToStorage(STORAGE_KEYS.LANGUAGE, lang);
	}

	setTheme(theme: Theme): void {
		this.theme = theme;
		saveToStorage(STORAGE_KEYS.THEME, theme);
	}

	createNewChat(): string {
		const newChat: Chat = {
			id: createId(),
			title: '',
			messages: [],
			createdAt: Date.now()
		};
		this.chats = [newChat, ...this.chats];
		this.activeChatId = newChat.id;
		this.persistChats();
		return newChat.id;
	}

	selectChat(chatId: string): void {
		if (this.chats.some((c) => c.id === chatId)) {
			this.activeChatId = chatId;
			saveToStorage(STORAGE_KEYS.ACTIVE_CHAT_ID, chatId);
		}
	}

	deleteChat(chatId: string): void {
		this.chats = this.chats.filter((c) => c.id !== chatId);
		if (this.activeChatId === chatId) {
			this.activeChatId = this.chats.length > 0 ? this.chats[0].id : null;
		}
		this.persistChats();
	}

	ensureActiveChat(): Chat {
		if (this.activeChat) {
			return this.activeChat;
		}
		const id = this.createNewChat();
		return this.chats.find((c) => c.id === id)!;
	}

	addMessage(chatId: string, message: Omit<Message, 'id'>): Message {
		const fullMessage: Message = {
			...message,
			id: createId()
		};

		this.chats = this.chats.map((chat) => {
			if (chat.id !== chatId) return chat;
			const isFirstUserMessage =
				message.role === 'user' && chat.messages.length === 0 && !chat.title;
			return {
				...chat,
				title: isFirstUserMessage ? generateTitle(message.text) : chat.title,
				messages: [...chat.messages, fullMessage]
			};
		});

		this.persistChats();
		return fullMessage;
	}

	updateMessageText(chatId: string, messageId: string, text: string): void {
		this.chats = this.chats.map((chat) => {
			if (chat.id !== chatId) return chat;
			return {
				...chat,
				messages: chat.messages.map((m) => (m.id === messageId ? { ...m, text } : m))
			};
		});
		this.persistChats();
	}
}

export const appStore = new AppStore();
