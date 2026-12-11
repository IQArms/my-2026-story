import { scenes, type Locale, type Scene } from './story';
export function detectLocale(): Locale { if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('hu')) return 'hu'; return 'en'; }
export function currentScene(index:number): Scene { return scenes[Math.max(0, Math.min(index, scenes.length - 1))]; }
export function progress(index:number): number { return Math.round((index / (scenes.length - 1)) * 100); }
