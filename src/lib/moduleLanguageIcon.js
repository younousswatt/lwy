export function getModuleLanguageIcon(module) {
  const slug = module.slug;

  if (module.track === 'php') return 'php';
  if (module.track === 'angular') return 'angular';
  if (module.track === 'c') return 'c';
  if (module.track === 'cpp') return 'cpp';
  if (module.track === 'python') return 'python';
  if (module.track === 'ia-big-data') return slug.includes('sql') ? 'sql' : 'python';
  if (slug.includes('css')) return 'css3';
  if (slug.includes('git')) return 'git';
  if (slug.includes('html') || slug.includes('fondamentaux-web') || slug.includes('qualite-web')) return 'html5';
  return 'javascript';
}

const TRACK_LANGUAGE_ICONS = {
  devweb: 'html5',
  python: 'python',
  'ia-big-data': 'python',
  angular: 'angular',
  php: 'php',
  c: 'c',
  cpp: 'cpp',
  java: 'java',
};

export function getTrackLanguageIcon(track) {
  return TRACK_LANGUAGE_ICONS[track.slug] ?? 'javascript';
}
