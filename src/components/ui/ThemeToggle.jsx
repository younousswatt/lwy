import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

const options = [
  { value: 'light', label: 'Clair', Icon: Sun },
  { value: 'dark', label: 'Sombre', Icon: Moon },
  { value: 'system', label: 'Système', Icon: Monitor },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Sélection du thème d'affichage">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          className={`theme-option${theme === value ? ' active' : ''}`}
          aria-pressed={theme === value}
          aria-label={`Thème ${label}`}
          title={`Thème ${label}`}
          onClick={() => setTheme(value)}
        >
          <Icon size={15} strokeWidth={2} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
