import { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import c from 'highlight.js/lib/languages/c';
import cpp from 'highlight.js/lib/languages/cpp';
import php from 'highlight.js/lib/languages/php';
import sql from 'highlight.js/lib/languages/sql';
import java from 'highlight.js/lib/languages/java';
import typescript from 'highlight.js/lib/languages/typescript';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import yaml from 'highlight.js/lib/languages/yaml';
import dockerfile from 'highlight.js/lib/languages/dockerfile';
import markdown from 'highlight.js/lib/languages/markdown';
import http from 'highlight.js/lib/languages/http';
import ini from 'highlight.js/lib/languages/ini';
import diff from 'highlight.js/lib/languages/diff';

hljs.registerLanguage('python', python);
hljs.registerLanguage('py', python);
hljs.registerLanguage('c', c);
hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('c++', cpp);
hljs.registerLanguage('php', php);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('java', java);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('json', json);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('yml', yaml);
hljs.registerLanguage('dockerfile', dockerfile);
hljs.registerLanguage('docker', dockerfile);
hljs.registerLanguage('markdown', markdown);
hljs.registerLanguage('md', markdown);
hljs.registerLanguage('http', http);
hljs.registerLanguage('ini', ini);
hljs.registerLanguage('toml', ini);
hljs.registerLanguage('diff', diff);

const LANGUAGE_META = {
  python: { label: 'Python', file: 'main.py', color: '#4b8bbe' },
  py: { label: 'Python', file: 'main.py', color: '#4b8bbe' },
  c: { label: 'C', file: 'main.c', color: '#5c8fd6' },
  cpp: { label: 'C++', file: 'main.cpp', color: '#5c8fd6' },
  'c++': { label: 'C++', file: 'main.cpp', color: '#5c8fd6' },
  php: { label: 'PHP', file: 'index.php', color: '#8892bf' },
  sql: { label: 'SQL', file: 'requete.sql', color: '#e38c00' },
  java: { label: 'Java', file: 'Main.java', color: '#e76f00' },
  typescript: { label: 'TypeScript', file: 'app.ts', color: '#3178c6' },
  ts: { label: 'TypeScript', file: 'app.ts', color: '#3178c6' },
  javascript: { label: 'JavaScript', file: 'script.js', color: '#d4b106' },
  js: { label: 'JavaScript', file: 'script.js', color: '#d4b106' },
  jsx: { label: 'React JSX', file: 'App.jsx', color: '#61dafb' },
  tsx: { label: 'React TSX', file: 'App.tsx', color: '#61dafb' },
  xml: { label: 'XML', file: 'donnees.xml', color: '#e37933' },
  html: { label: 'HTML', file: 'index.html', color: '#e34f26' },
  css: { label: 'CSS', file: 'styles.css', color: '#264de4' },
  bash: { label: 'Bash', file: 'terminal.sh', color: '#89e051' },
  sh: { label: 'Shell', file: 'terminal.sh', color: '#89e051' },
  shell: { label: 'Shell', file: 'terminal.sh', color: '#89e051' },
  console: { label: 'Terminal', file: 'terminal.sh', color: '#89e051' },
  json: { label: 'JSON', file: 'data.json', color: '#cbcb41' },
  yaml: { label: 'YAML', file: 'config.yml', color: '#cb171e' },
  yml: { label: 'YAML', file: 'config.yml', color: '#cb171e' },
  dockerfile: { label: 'Dockerfile', file: 'Dockerfile', color: '#2496ed' },
  docker: { label: 'Dockerfile', file: 'Dockerfile', color: '#2496ed' },
  markdown: { label: 'Markdown', file: 'README.md', color: '#519aba' },
  md: { label: 'Markdown', file: 'README.md', color: '#519aba' },
  http: { label: 'HTTP', file: 'requete.http', color: '#4ec9b0' },
  ini: { label: 'INI', file: 'config.ini', color: '#9aa6d4' },
  toml: { label: 'TOML', file: 'pyproject.toml', color: '#9c4221' },
  diff: { label: 'Diff', file: 'modifications.diff', color: '#4ec9b0' },
  text: { label: 'Texte', file: 'extrait.txt', color: '#9aa6d4' },
  plaintext: { label: 'Texte', file: 'extrait.txt', color: '#9aa6d4' },
  tree: { label: 'Arborescence', file: 'arborescence.txt', color: '#9aa6d4' },
};

const LANGUAGE_ALIASES = {
  python: 'python',
  py: 'python',
  cpp: 'cpp',
  'c++': 'cpp',
  ts: 'typescript',
  js: 'javascript',
  jsx: 'javascript',
  tsx: 'typescript',
  html: 'xml',
  xml: 'xml',
  sh: 'bash',
  shell: 'bash',
  console: 'bash',
  yml: 'yaml',
  docker: 'dockerfile',
  md: 'markdown',
  toml: 'ini',
};

function extractTitle(metastring = '', explicitTitle = '') {
  if (explicitTitle) return explicitTitle;
  if (!metastring) return '';
  const match = String(metastring).match(/(?:title|file|filename)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s]+))/);
  return match ? (match[1] || match[2] || match[3]) : '';
}

export default function CodeBlock({ language = 'text', title, metastring, children }) {
  const [copyState, setCopyState] = useState('idle');
  const langKey = String(language || 'text').toLowerCase();
  const meta = LANGUAGE_META[langKey] || { label: langKey.toUpperCase(), file: 'extrait.txt', color: '#9aa6d4' };
  const code = String(children ?? '').replace(/\n$/, '');
  const lines = code.split('\n');
  const fileName = extractTitle(metastring, title) || meta.file;
  const hljsLanguage = LANGUAGE_ALIASES[langKey] || langKey;
  const registeredLanguage = hljs.getLanguage(hljsLanguage) ? hljsLanguage : null;

  const highlighted = registeredLanguage
    ? hljs.highlight(code, { language: registeredLanguage, ignoreIllegals: true }).value
    : code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  async function copyCode() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      try {
        textarea.select();
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        textarea.remove();
      }
    }
    setCopyState(copied ? 'copied' : 'failed');
    window.setTimeout(() => setCopyState('idle'), 1800);
  }

  return (
    <div className={`code-block code-lang-${langKey}`}>
      <div className="code-window-bar">
        <div className="code-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-yellow" />
          <span className="dot-green" />
        </div>
        <div className="code-tab" title={fileName}>
          <FileCode2 size={14} style={{ color: meta.color }} aria-hidden="true" />
          <span>{fileName}</span>
        </div>
        <div className="code-window-actions">
          <span className="code-lang-badge">{meta.label}</span>
          <button className="copy-button" type="button" onClick={copyCode} aria-label={`Copier le code de ${fileName}`}>
            {copyState === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copyState === 'copied' ? 'Copié' : copyState === 'failed' ? 'Réessayer' : 'Copier'}</span>
          </button>
        </div>
      </div>
      <div className="code-scroll">
        <div className="code-gutter" aria-hidden="true">
          {lines.map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>
        <pre className="code-pre">
          <code className={`hljs language-${registeredLanguage || 'plaintext'}`} dangerouslySetInnerHTML={{ __html: highlighted }} />
        </pre>
      </div>
      <div className="code-statusbar">
        <span className="code-status-left">
          <span className="code-status-dot" aria-hidden="true" />
          {meta.label}
        </span>
        <span className="code-status-right">
          <span>{lines.length} {lines.length > 1 ? 'lignes' : 'ligne'}</span>
          <span>UTF-8</span>
          <span>Espaces : 4</span>
        </span>
      </div>
      <span className="sr-only" aria-live="polite">
        {copyState === 'copied' ? 'Code copié dans le presse-papiers.' : copyState === 'failed' ? 'La copie a échoué.' : ''}
      </span>
    </div>
  );
}
