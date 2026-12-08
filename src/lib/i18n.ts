import type { Language } from './types';

export const translations = {
	es: {
		newChat: 'Nuevo Chat',
		settings: 'Configuraciones',
		chatsHeader: 'Chats',
		noChats: 'Aún no hay conversaciones',
		deleteChat: 'Eliminar chat',
		welcomeTitle: '¡Bienvenido a Nebo Agent!',
		welcomeSubtitle: 'Consulta tus apuntes de estudio universitarios en segundos.',
		inputPlaceholder: 'Escribe tu pregunta sobre tus apuntes...',
		send: 'Enviar',
		stop: 'Detener',
		toggleSidebar: 'Alternar panel lateral',
		wakingAgent: 'Despertando agente y consultando apuntes...',
		sourcesLabel: 'Fuentes:',
		errorGeneric: 'Ocurrió un error al consultar el agente. Por favor, intenta de nuevo.',
		errorTimeout:
			'La solicitud tardó demasiado (el servidor puede estar iniciando). Intenta nuevamente en unos segundos.',
		settingsLanguageSection: 'Idioma',
		languageEs: 'Español',
		languageEn: 'Inglés',
		settingsThemeSection: 'Tema',
		themeLight: 'Modo Claro',
		themeDark: 'Modo Oscuro',
		settingsInfoSection: 'Información',
		about: 'Acerca de',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú',
		backToChat: 'Volver al chat',
		aboutTitle: 'Acerca de Nebo Agent',
		aboutLead:
			'Una plataforma web creada por Cristian Uribe Posada para que cualquier persona o estudiante pueda explorar y consultar de forma conversacional sus apuntes de estudio universitarios en PDF alojados en Google Drive.',
		aboutDescription:
			'Nebo Agent está impulsada por un agente autónomo con ciclo ReAct (Reason → Act → Observe), Gemini y FastAPI que responde únicamente con base en los documentos verificados y cita sus fuentes, evitando alucinaciones y facilitando el repaso académico.',
		aboutTechTitle: 'Arquitectura y Tecnología',
		aboutTechItems: [
			'Agente autónomo con ciclo ReAct (Reason → Act → Observe)',
			'Modelos Gemini para comprensión y síntesis de apuntes',
			'Backend en FastAPI conectado a apuntes PDF en Google Drive',
			'Respuestas fundamentadas exclusivamente en documentos verificados con citación de fuentes'
		],
		aboutAuthorLabel: 'Creado por',
		aboutAuthorName: 'Cristian Uribe Posada'
	},
	en: {
		newChat: 'New Chat',
		settings: 'Settings',
		chatsHeader: 'Chats',
		noChats: 'No conversations yet',
		deleteChat: 'Delete chat',
		welcomeTitle: 'Welcome to Nebo Agent!',
		welcomeSubtitle: 'Query your university study notes in seconds.',
		inputPlaceholder: 'Ask a question about your notes...',
		send: 'Send',
		stop: 'Stop',
		toggleSidebar: 'Toggle sidebar',
		wakingAgent: 'Waking up agent and searching notes...',
		sourcesLabel: 'Sources:',
		errorGeneric: 'An error occurred while querying the agent. Please try again.',
		errorTimeout:
			'The request timed out (the server may be waking up). Please try again in a few seconds.',
		settingsLanguageSection: 'Language',
		languageEs: 'Spanish',
		languageEn: 'English',
		settingsThemeSection: 'Theme',
		themeLight: 'Light Mode',
		themeDark: 'Dark Mode',
		settingsInfoSection: 'Information',
		about: 'About',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		backToChat: 'Back to chat',
		aboutTitle: 'About Nebo Agent',
		aboutLead:
			'A web platform created by Cristian Uribe Posada so that any person or student can explore and conversationally query their university study notes in PDF hosted on Google Drive.',
		aboutDescription:
			'Nebo Agent is powered by an autonomous agent using a ReAct (Reason → Act → Observe) loop, Gemini, and FastAPI that answers strictly based on verified documents and cites its sources, avoiding hallucinations and making academic review easier.',
		aboutTechTitle: 'Architecture & Technology',
		aboutTechItems: [
			'Autonomous agent with ReAct loop (Reason → Act → Observe)',
			'Gemini models for note comprehension and synthesis',
			'FastAPI backend connected to PDF study notes in Google Drive',
			'Answers grounded exclusively in verified documents with source citations'
		],
		aboutAuthorLabel: 'Created by',
		aboutAuthorName: 'Cristian Uribe Posada'
	}
} as const;

export function getTranslations(lang: Language) {
	return translations[lang];
}
