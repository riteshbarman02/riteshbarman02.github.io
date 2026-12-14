import Prism from 'prismjs';

// Import common Prism language definitions
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-markdown';
import 'prismjs/components/prism-ini';
import 'prismjs/components/prism-graphql';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-docker';
import 'prismjs/components/prism-git';
import 'prismjs/components/prism-diff';

export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

const languageAliases: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  sh: 'bash',
  zsh: 'bash',
  shell: 'bash',
  html: 'markup',
  xml: 'markup',
  svg: 'markup',
  yml: 'yaml',
  md: 'markdown',
  dockerfile: 'docker',
  jsonc: 'json',
};

// Plain text / unhighlighted types
const plainLanguages = new Set([
  'text',
  'txt',
  'plaintext',
  'output',
  'terminal',
  'console',
  'none',
  'ssh',
  'log',
  'tree',
]);

export function highlightCode(code: string, language?: string): string {
  if (!code) return '';

  if (!language) {
    return escapeHtml(code);
  }

  const normalizedLang = language.toLowerCase().trim();

  if (plainLanguages.has(normalizedLang)) {
    return escapeHtml(code);
  }

  const targetLang = languageAliases[normalizedLang] || normalizedLang;
  const grammar = Prism.languages[targetLang];

  if (!grammar) {
    return escapeHtml(code);
  }

  try {
    return Prism.highlight(code, grammar, targetLang);
  } catch (err) {
    console.error(`Failed to highlight code with language "${targetLang}":`, err);
    return escapeHtml(code);
  }
}
