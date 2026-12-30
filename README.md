# LWY — Learn With Yunus

LWY est une plateforme pédagogique en français pour apprendre l’algorithmique, la programmation et le développement web à travers des parcours structurés, des exemples exécutables et des projets.

Le projet est créé par **Younouss Watt**, étudiant ingénieur en IA et Big Data à l’ESMT Dakar.

## Parcours

| Parcours | Modules disponibles | Contenu |
| --- | ---: | --- |
| Développement web | 14 | HTML, CSS, JavaScript, Git et projet final |
| Python | 9 | Bases du langage, structures de données, programmation orientée objet et projet |
| Python pour l’IA et le Big Data | 15 sur 44 | Fondations Python et visualisation; les autres modules sont indiqués « À venir » |
| Angular | 8 | TypeScript, composants, services, formulaires, routage, RxJS et tests |
| PHP | 8 | PHP, XAMPP, formulaires, MySQL/PDO, sessions et projet |
| C | 8 | Fondamentaux, mémoire, pointeurs, fichiers et projet |
| C++ | 8 | C++ moderne, classes, RAII, STL, templates et tests |
| Java | À venir | Parcours en préparation |

Les parcours accessibles contiennent **70 modules**. Les contenus IA/Big Data marqués « À venir » ne sont pas encore accessibles.

## Fonctionnalités

- Parcours et modules présentés sous forme de cartes interactives avec logos.
- Thèmes clair, sombre et système.
- Navigation de cours avec sommaire, progression et passage au chapitre suivant.
- Exemples de code formatés comme dans un éditeur, avec copie en un clic et sorties affichées.
- Exercices, défis sans solution affichée et QCM en fin de module.
- Exemples contextualisés au Sénégal et instructions adaptées à Windows dans les cours concernés.

## Technologies

- React 18 et Vite 6
- React Router 6
- MDX 3 pour les cours
- Lucide React pour les icônes

## Démarrer en local

Prérequis : Node.js 20 ou ultérieur et npm.

```bash
git clone https://github.com/younousswatt/lwy.git
cd lwy
npm ci
npm run dev
```

Vite affiche l’adresse locale à ouvrir dans le navigateur.

Pour générer et prévisualiser le build de production :

```bash
npm run build
npm run preview
```

## Exécuter les exercices PHP sous Windows

Installez XAMPP avec Apache, PHP et MySQL/MariaDB. Démarrez Apache et MySQL depuis le panneau XAMPP, puis placez les fichiers PHP dans un sous-dossier de `C:\xampp\htdocs`, par exemple `C:\xampp\htdocs\bibliotheque`.

Ouvrez ensuite `http://localhost/bibliotheque/` dans le navigateur. N’ouvrez pas un fichier PHP directement depuis l’explorateur Windows : il doit être servi par Apache. Les identifiants locaux ne conviennent pas à la production; ne publiez jamais de secrets dans Git.

## Organisation du projet

```text
public/                 Logos, icônes et ressources statiques
src/components/         Composants d’interface
src/content/            Cours MDX organisés par parcours
src/data/modules.js     Catalogue des modules et disponibilité
src/data/tracks.js      Catalogue des parcours
src/pages/              Pages et vues de l’application
src/styles/             Styles globaux et styles des cours
.github/workflows/      Déploiement GitHub Pages
```

### Ajouter un cours

1. Ajoutez les métadonnées du module dans `src/data/modules.js` : parcours, identifiant, ordre, titre, section, niveau, durée, description, livrable et prérequis.
2. Créez `src/content/<parcours>/<identifiant>/index.mdx`.
3. Rédigez le cours en Markdown/MDX. Les titres de niveau 2 alimentent le sommaire.
4. Lancez `npm run build` pour vérifier la compilation.

Les logos de parcours et de langages se trouvent dans `public/languages/`.

## Déploiement

Le workflow GitHub Actions construit et publie le site sur GitHub Pages lors d’un push sur `main` ou d’un lancement manuel du workflow. Dans les paramètres Pages du dépôt, choisissez **GitHub Actions** comme source de déploiement.

La configuration Vite utilise automatiquement le chemin `/lwy/` pour GitHub Pages.

## Licence

Ce projet est distribué sous licence MIT. Voir [LICENSE](./LICENSE).
