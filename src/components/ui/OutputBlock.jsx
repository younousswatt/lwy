import { Children, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

function textFromChildren(children) {
  return Children.toArray(children).map((child) => {
    if (typeof child === 'string' || typeof child === 'number') return String(child);
    if (child?.props?.children) return textFromChildren(child.props.children);
    return '';
  }).join('');
}

export default function OutputBlock({ children, label = 'Sortie d’exécution', badge = 'Console' }) {
  const [copyState, setCopyState] = useState('idle');
  const text = textFromChildren(children).replace(/\n$/, '');

  async function copyOutput() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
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
    <div className="output-block">
      <div className="output-header">
        <div className="output-title">
          <Terminal size={15} aria-hidden="true" />
          <span>{label}</span>
        </div>
        <div className="output-actions">
          <span className="output-badge">{badge}</span>
          <button type="button" className="output-copy" onClick={copyOutput} aria-label="Copier la sortie">
            {copyState === 'copied' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            <span>{copyState === 'copied' ? 'Copié' : copyState === 'failed' ? 'Réessayer' : 'Copier'}</span>
          </button>
        </div>
      </div>
      <pre className="output-pre"><code>{text}</code></pre>
      <span className="sr-only" aria-live="polite">
        {copyState === 'copied' ? 'Sortie copiée dans le presse-papiers.' : copyState === 'failed' ? 'La copie a échoué.' : ''}
      </span>
    </div>
  );
}
