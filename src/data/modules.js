export const MODULES = [
  {
    "track": "devweb",
    "slug": "fondamentaux-web",
    "order": 1,
    "title": "Fondamentaux du web",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Fonctionnement du web (client/serveur, HTTP, URL, DNS), outils de développement et premier fichier HTML.",
    "livrable": "Page \"Bonjour\" servie en local",
    "prerequisites": []
  },
  {
    "track": "devweb",
    "slug": "html-structure",
    "order": 2,
    "title": "HTML : Structure",
    "section": "html",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Balises sémantiques, texte, liens, images, listes, tableaux et chemins relatifs/absolus.",
    "livrable": "CV HTML",
    "prerequisites": [
      "fondamentaux-web"
    ]
  },
  {
    "track": "devweb",
    "slug": "html-formulaires",
    "order": 3,
    "title": "HTML : Formulaires",
    "section": "html",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Champs de formulaire, validation native, labels et accessibilité des formulaires.",
    "livrable": "Formulaire d'inscription",
    "prerequisites": [
      "html-structure"
    ]
  },
  {
    "track": "devweb",
    "slug": "css-bases",
    "order": 4,
    "title": "CSS : Bases",
    "section": "css",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Sélecteurs, cascade, spécificité, héritage, modèle de boîte, unités, couleurs et typographie.",
    "livrable": "CV stylisé",
    "prerequisites": [
      "html-structure"
    ]
  },
  {
    "track": "devweb",
    "slug": "css-layout",
    "order": 5,
    "title": "CSS : Mise en page",
    "section": "css",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Display, position, Flexbox, Grid, responsive, media queries et approche mobile first.",
    "livrable": "Landing page",
    "prerequisites": [
      "css-bases"
    ]
  },
  {
    "track": "devweb",
    "slug": "css-avance",
    "order": 6,
    "title": "CSS : Avancé",
    "section": "css",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Variables CSS, pseudo classes/éléments, transitions, animations, organisation et thème clair/sombre.",
    "livrable": "Mini design system",
    "prerequisites": [
      "css-layout"
    ]
  },
  {
    "track": "devweb",
    "slug": "js-bases",
    "order": 7,
    "title": "JavaScript : Bases",
    "section": "js",
    "level": "Débutant",
    "duration": "2 semaines",
    "description": "Types, variables, opérateurs, conditions, boucles, fonctions et portée.",
    "livrable": "Calculatrice en console",
    "prerequisites": [
      "html-structure",
      "css-bases"
    ]
  },
  {
    "track": "devweb",
    "slug": "js-structures",
    "order": 8,
    "title": "JavaScript : Structures de données",
    "section": "js",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Tableaux, objets, méthodes (map, filter, reduce), destructuration, spread et JSON.",
    "livrable": "Gestionnaire de notes",
    "prerequisites": [
      "js-bases"
    ]
  },
  {
    "track": "devweb",
    "slug": "js-dom",
    "order": 9,
    "title": "JavaScript : le DOM",
    "section": "js",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Sélection, modification, événements, délégation et formulaires.",
    "livrable": "Todo list",
    "prerequisites": [
      "js-structures"
    ]
  },
  {
    "track": "devweb",
    "slug": "js-asynchrone-api",
    "order": 10,
    "title": "JavaScript : Asynchrone et API",
    "section": "js",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Callbacks, promesses, async/await, fetch, gestion d'erreurs et CORS.",
    "livrable": "Application météo",
    "prerequisites": [
      "js-dom"
    ]
  },
  {
    "track": "devweb",
    "slug": "js-moderne",
    "order": 11,
    "title": "JavaScript : JavaScript moderne",
    "section": "js",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Modules ES, localStorage, gestion d'erreurs, débogage et bonnes pratiques.",
    "livrable": "Todo list persistante et modulaire",
    "prerequisites": [
      "js-asynchrone-api"
    ]
  },
  {
    "track": "devweb",
    "slug": "git-github",
    "order": 12,
    "title": "Git et GitHub",
    "section": "pro",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Git (commit, branche, merge), GitHub, Pages et workflow de publication.",
    "livrable": "Portfolio publié",
    "prerequisites": [
      "css-avance",
      "js-moderne"
    ]
  },
  {
    "track": "devweb",
    "slug": "qualite-web",
    "order": 13,
    "title": "Qualité web",
    "section": "pro",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Accessibilité (WCAG), performance, SEO de base et validation.",
    "livrable": "Audit d'un site existant",
    "prerequisites": [
      "html-formulaires",
      "css-avance",
      "js-dom"
    ]
  },
  {
    "track": "devweb",
    "slug": "projet-final",
    "order": 14,
    "title": "Projet final : Bibliothèque de films",
    "section": "pro",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Application complète intégrant API, DOM, stockage, responsive et déploiement.",
    "livrable": "Bibliothèque de films",
    "prerequisites": [
      "js-asynchrone-api",
      "git-github",
      "qualite-web"
    ]
  },
  {
    "track": "php",
    "slug": "php-demarrage-xampp",
    "order": 1,
    "title": "Démarrer avec PHP et XAMPP",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Installation de XAMPP, Apache, PHP, htdocs, première page dynamique et syntaxe PHP.",
    "livrable": "Page PHP exécutée localement avec Apache",
    "prerequisites": []
  },
  {
    "track": "php",
    "slug": "php-variables-controle-fonctions",
    "order": 2,
    "title": "Types, conditions, boucles et fonctions PHP",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Types, opérateurs, tableaux, structures de contrôle, fonctions et portée des variables.",
    "livrable": "Calculateur de budget en PHP",
    "prerequisites": [
      "php-demarrage-xampp"
    ]
  },
  {
    "track": "php",
    "slug": "php-formulaires-validation",
    "order": 3,
    "title": "Formulaires HTTP et validation",
    "section": "intermediate",
    "level": "Débutant à intermédiaire",
    "duration": "1 semaine",
    "description": "Requêtes GET et POST, validation côté serveur, échappement HTML et modèle POST/Redirect/GET.",
    "livrable": "Formulaire de contact validé et accessible",
    "prerequisites": [
      "php-variables-controle-fonctions"
    ]
  },
  {
    "track": "php",
    "slug": "php-mysql-pdo",
    "order": 4,
    "title": "MySQL avec PDO et XAMPP",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Configuration de MySQL, schéma relationnel, connexion PDO, requêtes préparées et transactions.",
    "livrable": "Base de données de bibliothèque connectée avec PDO",
    "prerequisites": [
      "php-formulaires-validation"
    ]
  },
  {
    "track": "php",
    "slug": "php-crud-mysql",
    "order": 5,
    "title": "CRUD et relations MySQL",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Créer, lire, modifier et supprimer des données, clés étrangères, pagination et erreurs SQL.",
    "livrable": "Gestionnaire de livres avec persistance MySQL",
    "prerequisites": [
      "php-mysql-pdo"
    ]
  },
  {
    "track": "php",
    "slug": "php-sessions-auth",
    "order": 6,
    "title": "Sessions, authentification et protection CSRF",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Sessions PHP, mots de passe hachés, connexion, contrôle d’accès, cookies et jetons CSRF.",
    "livrable": "Espace privé à accès protégé",
    "prerequisites": [
      "php-crud-mysql"
    ]
  },
  {
    "track": "php",
    "slug": "php-architecture-tests-deploiement",
    "order": 7,
    "title": "Architecture, tests et déploiement PHP",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Séparation des responsabilités, configuration, Composer, tests, journaux et préparation à la production.",
    "livrable": "Application organisée, testée et documentée",
    "prerequisites": [
      "php-sessions-auth"
    ]
  },
  {
    "track": "php",
    "slug": "php-projet-final",
    "order": 8,
    "title": "Projet final : Bibliothèque avec PHP et MySQL",
    "section": "project",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Application web complète avec XAMPP, PHP, PDO, MySQL, CRUD, authentification, sécurité et tests.",
    "livrable": "Bibliothèque web privée, persistante et documentée",
    "prerequisites": [
      "php-architecture-tests-deploiement"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-demarrage-typescript",
    "order": 1,
    "title": "Démarrer avec Angular et TypeScript",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Outillage, TypeScript essentiel, CLI Angular, composants standalone et structure d’une application.",
    "livrable": "Première application Angular",
    "prerequisites": []
  },
  {
    "track": "angular",
    "slug": "angular-composants-templates",
    "order": 2,
    "title": "Composants et templates",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Templates, bindings, événements, contrôle de flux, signaux et communication entre composants.",
    "livrable": "Catalogue de composants interactif",
    "prerequisites": [
      "angular-demarrage-typescript"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-services-di",
    "order": 3,
    "title": "Services et injection de dépendances",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Services injectables, fournisseurs, injection de dépendances et partage d’état réactif.",
    "livrable": "Service de gestion de bibliothèque",
    "prerequisites": [
      "angular-composants-templates"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-formulaires-validation",
    "order": 4,
    "title": "Formulaires et validation",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Formulaires réactifs typés, validateurs, messages d’erreur et soumission accessible.",
    "livrable": "Formulaire d’inscription validé",
    "prerequisites": [
      "angular-services-di"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-routage",
    "order": 5,
    "title": "Routage et navigation",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Routes, paramètres, navigation, routes enfants, gardes et chargement différé.",
    "livrable": "Application à plusieurs vues",
    "prerequisites": [
      "angular-services-di"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-http-rxjs",
    "order": 6,
    "title": "HTTP, RxJS et données asynchrones",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "HttpClient, observables, opérateurs RxJS, états de chargement et gestion des erreurs.",
    "livrable": "Explorateur de données d’API",
    "prerequisites": [
      "angular-routage",
      "angular-services-di"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-tests-qualite",
    "order": 7,
    "title": "Tests et qualité d’une application Angular",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Tests de composants et services, accessibilité, configuration, lint et production.",
    "livrable": "Suite de tests ciblée",
    "prerequisites": [
      "angular-formulaires-validation",
      "angular-http-rxjs"
    ]
  },
  {
    "track": "angular",
    "slug": "angular-projet-final",
    "order": 8,
    "title": "Projet final : Tableau de bord Angular",
    "section": "project",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Application complète avec navigation, formulaires, API, état partagé, tests et documentation.",
    "livrable": "Tableau de bord Angular fonctionnel",
    "prerequisites": [
      "angular-tests-qualite"
    ]
  },
  {
    "track": "c",
    "slug": "c-demarrage-compilation",
    "order": 1,
    "title": "Démarrer avec C et la compilation",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Outils, compilation, édition de liens, fonction main, entrées sorties et diagnostics.",
    "livrable": "Programme compilé « Bonjour »",
    "prerequisites": []
  },
  {
    "track": "c",
    "slug": "c-types-operateurs",
    "order": 2,
    "title": "Types, variables et opérateurs",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Types entiers et flottants, conversions, constantes, expressions et formatage des entrées sorties.",
    "livrable": "Calculateur de conversions",
    "prerequisites": [
      "c-demarrage-compilation"
    ]
  },
  {
    "track": "c",
    "slug": "c-conditions-boucles",
    "order": 3,
    "title": "Conditions et boucles",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Conditions, switch, boucles, validation des entrées et conception d’algorithmes.",
    "livrable": "Jeu de devinettes en console",
    "prerequisites": [
      "c-types-operateurs"
    ]
  },
  {
    "track": "c",
    "slug": "c-fonctions-portee",
    "order": 4,
    "title": "Fonctions et portée",
    "section": "intermediate",
    "level": "Débutant à intermédiaire",
    "duration": "1 semaine",
    "description": "Prototypes, paramètres, valeurs de retour, portée, durée de vie et décomposition.",
    "livrable": "Bibliothèque de fonctions mathématiques",
    "prerequisites": [
      "c-conditions-boucles"
    ]
  },
  {
    "track": "c",
    "slug": "c-tableaux-chaines",
    "order": 5,
    "title": "Tableaux et chaînes de caractères",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Tableaux, parcours, chaînes terminées par zéro, limites et fonctions de <string.h>.",
    "livrable": "Analyseur de texte",
    "prerequisites": [
      "c-fonctions-portee"
    ]
  },
  {
    "track": "c",
    "slug": "c-pointeurs-memoire",
    "order": 6,
    "title": "Pointeurs et gestion mémoire",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Adresses, pointeurs, passage par adresse, allocation dynamique et prévention des erreurs mémoire.",
    "livrable": "Tableau dynamique sécurisé",
    "prerequisites": [
      "c-tableaux-chaines"
    ]
  },
  {
    "track": "c",
    "slug": "c-structures-fichiers",
    "order": 7,
    "title": "Structures, fichiers et modules",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Structures, fichiers texte et binaires, en têtes, compilation séparée et Makefile.",
    "livrable": "Carnet de contacts persistant",
    "prerequisites": [
      "c-pointeurs-memoire"
    ]
  },
  {
    "track": "c",
    "slug": "c-projet-final",
    "order": 8,
    "title": "Projet final : Gestionnaire de contacts en C",
    "section": "project",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Application en console modulaire intégrant structures, mémoire dynamique, fichiers et tests.",
    "livrable": "Gestionnaire de contacts compilable et documenté",
    "prerequisites": [
      "c-structures-fichiers"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-demarrage-fondamentaux",
    "order": 1,
    "title": "Démarrer avec C++ moderne",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Compilation, structure d’un programme, types, initialisation uniforme et entrées sorties.",
    "livrable": "Calculateur compilé en C++",
    "prerequisites": []
  },
  {
    "track": "cpp",
    "slug": "cpp-controle-fonctions",
    "order": 2,
    "title": "Contrôle du programme et fonctions",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Conditions, boucles, fonctions, références, surcharge et premières règles de const correctness.",
    "livrable": "Outils de calcul en console",
    "prerequisites": [
      "cpp-demarrage-fondamentaux"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-classes-encapsulation",
    "order": 3,
    "title": "Classes et encapsulation",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Classes, invariants, constructeurs, méthodes, visibilité et séparation interface implémentation.",
    "livrable": "Modèle de compte bancaire",
    "prerequisites": [
      "cpp-controle-fonctions"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-raii-smart-pointers",
    "order": 4,
    "title": "RAII et gestion des ressources",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Durée de vie, destructeurs, RAII, copies, déplacements et pointeurs intelligents.",
    "livrable": "Gestionnaire de ressources sans fuite",
    "prerequisites": [
      "cpp-classes-encapsulation"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-conteneurs-algorithmes",
    "order": 5,
    "title": "Conteneurs et algorithmes STL",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "vector, map, unordered_map, itérateurs, algorithmes standard et lambdas.",
    "livrable": "Analyseur de résultats",
    "prerequisites": [
      "cpp-raii-smart-pointers"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-templates-erreurs",
    "order": 6,
    "title": "Templates, erreurs et fichiers",
    "section": "advanced",
    "level": "Intermédiaire à avancé",
    "duration": "2 semaines",
    "description": "Fonctions et classes génériques, exceptions, flux de fichiers et conception robuste.",
    "livrable": "Bibliothèque générique de stockage",
    "prerequisites": [
      "cpp-conteneurs-algorithmes"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-tests-qualite",
    "order": 7,
    "title": "Tests, débogage et qualité C++",
    "section": "advanced",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Assertions, tests unitaires, avertissements du compilateur, sanitizers et CMake.",
    "livrable": "Projet configuré et testé",
    "prerequisites": [
      "cpp-templates-erreurs"
    ]
  },
  {
    "track": "cpp",
    "slug": "cpp-projet-final",
    "order": 8,
    "title": "Projet final : Catalogue en C++",
    "section": "project",
    "level": "Intermédiaire à avancé",
    "duration": "2 semaines",
    "description": "Application console orientée objet avec STL, persistance, validations et tests.",
    "livrable": "Catalogue de médiathèque documenté",
    "prerequisites": [
      "cpp-tests-qualite"
    ]
  },
  {
    "track": "python",
    "slug": "python-introduction",
    "order": 1,
    "title": "Introduction à Python",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Installation, environnement de développement, premiers programmes et structure de base de Python.",
    "livrable": "Script de calcul simple",
    "prerequisites": []
  },
  {
    "track": "python",
    "slug": "python-variables-types",
    "order": 2,
    "title": "Variables et types",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Types de données (int, float, str, bool), variables, opérateurs et conversions.",
    "livrable": "Convertisseur d'unités",
    "prerequisites": [
      "python-introduction"
    ]
  },
  {
    "track": "python",
    "slug": "python-control-flow",
    "order": 3,
    "title": "Structures de contrôle",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Conditions (if/elif/else), boucles (for, while), break, continue et comprehensions.",
    "livrable": "Jeu de devinettes",
    "prerequisites": [
      "python-variables-types"
    ]
  },
  {
    "track": "python",
    "slug": "python-functions",
    "order": 4,
    "title": "Fonctions",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Définition, paramètres, retour, lambda, décorateurs et portée.",
    "livrable": "Bibliothèque de fonctions utilitaires",
    "prerequisites": [
      "python-control-flow"
    ]
  },
  {
    "track": "python",
    "slug": "python-data-structures",
    "order": 5,
    "title": "Structures de données",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Listes, tuples, dictionnaires, sets, opérations courantes et algorithmes de base.",
    "livrable": "Gestionnaire de contacts",
    "prerequisites": [
      "python-functions"
    ]
  },
  {
    "track": "python",
    "slug": "python-files-exceptions",
    "order": 6,
    "title": "Fichiers et exceptions",
    "section": "intermediate",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Lecture/écriture de fichiers, context managers, try/except/finally et exceptions personnalisées.",
    "livrable": "Analyseur de logs",
    "prerequisites": [
      "python-data-structures"
    ]
  },
  {
    "track": "python",
    "slug": "python-oop",
    "order": 7,
    "title": "Programmation orientée objet",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Classes, objets, héritage, polymorphisme, encapsulation et méthodes spéciales.",
    "livrable": "Système de gestion simple",
    "prerequisites": [
      "python-files-exceptions"
    ]
  },
  {
    "track": "python",
    "slug": "python-modules-packages",
    "order": 8,
    "title": "Modules et packages",
    "section": "advanced",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Importation, création de modules, packages, __init__, pip et distribution.",
    "livrable": "Package Python réutilisable",
    "prerequisites": [
      "python-oop"
    ]
  },
  {
    "track": "python",
    "slug": "python-project-final",
    "order": 9,
    "title": "Projet final : Application en ligne de commande",
    "section": "project",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Application en ligne de commande complète intégrant tous les concepts appris.",
    "livrable": "Application CLI fonctionnelle",
    "prerequisites": [
      "python-modules-packages"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-panorama",
    "order": 1,
    "title": "Panorama de l'IA, du Machine Learning et du Big Data",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Histoire et définitions de l'intelligence artificielle, types d'apprentissage, cycle de vie d'un projet data et métiers du domaine.",
    "livrable": "Cartographie d'un cas d'usage IA",
    "prerequisites": []
  },
  {
    "track": "ia-big-data",
    "slug": "ia-environnement",
    "order": 2,
    "title": "Environnement de travail data et notebooks Jupyter",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Environnements virtuels, pip, installation des bibliothèques data, Jupyter Notebook, VS Code et Google Colab.",
    "livrable": "Environnement virtuel documenté",
    "prerequisites": [
      "ia-panorama"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-numpy-tableaux",
    "order": 3,
    "title": "NumPy : création et structure des tableaux",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Objets ndarray, dimensions, forme, types numériques, création de tableaux et attribution de valeurs.",
    "livrable": "Explorateur de tableaux multidimensionnels",
    "prerequisites": [
      "ia-environnement"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-numpy-indexation",
    "order": 4,
    "title": "NumPy : indexation, découpage et masques",
    "section": "fondations",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Accès aux éléments, tranches, indexation avancée, masques booléens et copie contre vue.",
    "livrable": "Filtre de données numériques avec masques",
    "prerequisites": [
      "ia-numpy-tableaux"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-numpy-vectorisation",
    "order": 5,
    "title": "NumPy : vectorisation, broadcasting et algèbre linéaire",
    "section": "fondations",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Opérations vectorisées, règles de broadcasting, fonctions universelles, produit matriciel, normes et valeurs propres.",
    "livrable": "Moteur de calcul matriciel vectorisé",
    "prerequisites": [
      "ia-numpy-indexation"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pandas-dataframes",
    "order": 6,
    "title": "Pandas : Series, DataFrame et importation de fichiers",
    "section": "fondations",
    "level": "Débutant",
    "duration": "1 semaine",
    "description": "Structures Series et DataFrame, index, lecture et écriture CSV, Excel et JSON avec Pandas.",
    "livrable": "Chargeur de fichiers tabulaires",
    "prerequisites": [
      "ia-numpy-tableaux"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pandas-selection",
    "order": 7,
    "title": "Pandas : sélection, filtrage et transformation de colonnes",
    "section": "fondations",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Sélection loc et iloc, masques conditionnels, méthode query, création et transformation de colonnes avec apply.",
    "livrable": "Nettoyeur de colonnes métier",
    "prerequisites": [
      "ia-pandas-dataframes"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pandas-groupby",
    "order": 8,
    "title": "Pandas : agrégations, tableaux croisés et jointures",
    "section": "fondations",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "GroupBy, fonctions d'agrégation, pivot_table, merge, join, concaténation et données temporelles.",
    "livrable": "Tableau de bord agrégé par région",
    "prerequisites": [
      "ia-pandas-selection"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pandas-nettoyage",
    "order": 9,
    "title": "Pandas : valeurs manquantes, doublons et données aberrantes",
    "section": "fondations",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Détection et imputation des valeurs manquantes, suppression de doublons, conversion de types et traitement des valeurs aberrantes.",
    "livrable": "Pipeline de nettoyage d'un jeu de données",
    "prerequisites": [
      "ia-pandas-groupby"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-matplotlib-bases",
    "order": 10,
    "title": "Matplotlib : figures, courbes et sous graphiques",
    "section": "visualisation",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Architecture pyplot, figures, axes, styles de courbes, annotations, légendes, sous graphiques et export d'images.",
    "livrable": "Planche graphique multipanneaux",
    "prerequisites": [
      "ia-pandas-dataframes"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-matplotlib-distributions",
    "order": 11,
    "title": "Matplotlib : histogrammes, boîtes à moustaches et nuages de points",
    "section": "visualisation",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Histogrammes, diagrammes en barres, boxplots, nuages de points, cartes de chaleur et personnalisation avancée.",
    "livrable": "Rapport visuel de distribution",
    "prerequisites": [
      "ia-matplotlib-bases"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-seaborn",
    "order": 12,
    "title": "Seaborn : visualisations statistiques avancées",
    "section": "visualisation",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Thèmes Seaborn, distributions univariées et bivariées, graphiques catégoriels, matrices de corrélation et pairplot.",
    "livrable": "Galerie graphique statistique",
    "prerequisites": [
      "ia-matplotlib-distributions"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-statistiques-descriptives",
    "order": 13,
    "title": "Statistiques descriptives et indicateurs de dispersion",
    "section": "visualisation",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Tendances centrales, variance, écart type, quantiles, asymétrie, kurtosis et analyse statistique avec SciPy.",
    "livrable": "Analyseur statistique complet",
    "prerequisites": [
      "ia-numpy-vectorisation"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-probabilites",
    "order": 14,
    "title": "Probabilités et lois de probabilité pour la data",
    "section": "visualisation",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Notions de probabilité, variables aléatoires, lois normale, binomiale, de Poisson et uniforme, théorème central limite.",
    "livrable": "Simulateur de lois de probabilité",
    "prerequisites": [
      "ia-statistiques-descriptives"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-correlation-tests",
    "order": 15,
    "title": "Corrélation, covariance et tests d'hypothèses",
    "section": "visualisation",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Corrélations de Pearson et Spearman, covariance, intervalles de confiance, p value et tests de Student et du chi carré.",
    "livrable": "Rapport de tests statistiques",
    "prerequisites": [
      "ia-probabilites"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-bigdata-ecosysteme",
    "order": 16,
    "title": "Écosystème Big Data, architectures et formats de données",
    "section": "bigdata",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Les 5V du Big Data, stockage distribué HDFS, architectures batch et streaming, format Parquet et écosystème Hadoop.",
    "livrable": "Dossier d'architecture Big Data",
    "prerequisites": [
      "ia-pandas-dataframes"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-sql-analyse",
    "order": 17,
    "title": "SQL avancé pour l'analyse de données avec Python",
    "section": "bigdata",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Requêtes SELECT, jointures SQL, GROUP BY, sous requêtes, CTE, fonctions de fenêtre et intégration avec SQLite et Pandas.",
    "livrable": "Analyste SQL connecté à Python",
    "prerequisites": [
      "ia-pandas-groupby"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-nettoyage-massif",
    "order": 18,
    "title": "Pipelines de nettoyage de données massives et qualité des données",
    "section": "bigdata",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Contrôles de qualité, validation de schémas, gestion des encodages, journalisation des traitements et data engineering.",
    "livrable": "Pipeline validé de contrôle qualité",
    "prerequisites": [
      "ia-pandas-nettoyage",
      "ia-sql-analyse"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-gros-volumes",
    "order": 19,
    "title": "Traitement de gros volumes : découpage, parallélisme et Dask",
    "section": "bigdata",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Lecture par morceaux chunksize, multiprocessing, vectorisation mémoire, évaluation paresseuse et introduction à Dask.",
    "livrable": "Traiteur de fichier volumineux par chunks",
    "prerequisites": [
      "ia-nettoyage-massif"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pyspark",
    "order": 20,
    "title": "Apache Spark et PySpark : calcul distribué",
    "section": "bigdata",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "Architecture Spark, RDD, DataFrame Spark, transformations et actions, Spark SQL et optimisation avec Catalyst.",
    "livrable": "Application PySpark de statistiques distribuées",
    "prerequisites": [
      "ia-gros-volumes"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-ml-fondamentaux",
    "order": 21,
    "title": "Concepts fondamentaux du Machine Learning",
    "section": "mlSupervise",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Apprentissage supervisé, non supervisé et par renforcement, échantillons, caractéristiques, cibles et séparation apprentissage test.",
    "livrable": "Premier modèle prédictif de référence",
    "prerequisites": [
      "ia-pandas-nettoyage"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-scikit-pipeline",
    "order": 22,
    "title": "Prise en main de scikit et cycle de vie d'un modèle",
    "section": "mlSupervise",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "API unifiée de scikit learn, estimateurs, transformeurs, méthodes fit predict transform et Pipeline.",
    "livrable": "Premier pipeline scikit complet",
    "prerequisites": [
      "ia-ml-fondamentaux"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pretraitement",
    "order": 23,
    "title": "Prétraitement des données : normalisation et encodage",
    "section": "mlSupervise",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "StandardScaler, MinMaxScaler, RobustScaler, encodage ordinal et OneHotEncoder, imputation et ColumnTransformer.",
    "livrable": "Préprocesseur automatique de tableaux mixtes",
    "prerequisites": [
      "ia-scikit-pipeline"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-feature-engineering",
    "order": 24,
    "title": "Ingénierie des caractéristiques et sélection de variables",
    "section": "mlSupervise",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Création de variables pertinentes, discrétisation, transformations logarithmiques, sélection par filtre et par importance.",
    "livrable": "Jeu de caractéristiques enrichi",
    "prerequisites": [
      "ia-pretraitement"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-regression-lineaire",
    "order": 25,
    "title": "Régression linéaire simple et multiple",
    "section": "mlSupervise",
    "level": "Intermédiaire",
    "duration": "2 semaines",
    "description": "Droite des moindres carrés, équation normale, descente de gradient programmée à la main, erreurs MSE RMSE MAE et score R².",
    "livrable": "Modèle de régression codé puis vérifié avec scikit",
    "prerequisites": [
      "ia-ml-fondamentaux"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-regularisation",
    "order": 26,
    "title": "Surapprentissage, biais, variance et régularisation",
    "section": "mlSupervise",
    "level": "Avancé",
    "duration": "1 semaine",
    "description": "Compromis biais variance, surajustement, sous ajustement, pénalités L1 Lasso et L2 Ridge, ElasticNet et courbes de validation.",
    "livrable": "Étude comparative Ridge et Lasso",
    "prerequisites": [
      "ia-regression-lineaire"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-regression-logistique",
    "order": 27,
    "title": "Régression logistique et classification probabiliste",
    "section": "mlSupervise",
    "level": "Intermédiaire à avancé",
    "duration": "2 semaines",
    "description": "Fonction sigmoïde, probabilités, entropie croisée log loss, frontière de décision, seuil de classification et multiclasse.",
    "livrable": "Classifieur probabiliste binaire et multiclasse",
    "prerequisites": [
      "ia-regression-lineaire"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-metriques-classification",
    "order": 28,
    "title": "Métriques d'évaluation des modèles de classification",
    "section": "mlSupervise",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Matrice de confusion, exactitude, précision, rappel, F1 score, courbe ROC, aire AUC et compromis précision rappel.",
    "livrable": "Rapport complet de métriques de classification",
    "prerequisites": [
      "ia-regression-logistique"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-arbres-decision",
    "order": 29,
    "title": "Arbres de décision et interprétabilité",
    "section": "mlSupervise",
    "level": "Intermédiaire",
    "duration": "1 semaine",
    "description": "Indice de Gini, entropie, gain d'information, construction d'un arbre, profondeur maximale, élagage et importance des variables.",
    "livrable": "Arbre de décision élagué et interprété",
    "prerequisites": [
      "ia-ml-fondamentaux"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-forets-aleatoires",
    "order": 30,
    "title": "Forêts aléatoires et méthodes d'ensemble",
    "section": "mlSupervise",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Apprentissage d'ensemble, bagging, échantillonnage bootstrap, extra arbres, importance des variables et parallélisme.",
    "livrable": "Classifieur par forêt aléatoire optimisé",
    "prerequisites": [
      "ia-arbres-decision"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-gradient-boosting",
    "order": 31,
    "title": "Gradient Boosting, AdaBoost et XGBoost",
    "section": "mlSupervise",
    "level": "Avancé",
    "duration": "1 semaine",
    "description": "Principe du boosting, descente de gradient fonctionnelle, AdaBoost, GradientBoosting et Histogram Gradient Boosting.",
    "livrable": "Modèle boosting réglé et comparé aux forêts",
    "prerequisites": [
      "ia-forets-aleatoires"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-svm",
    "order": 32,
    "title": "Machines à vecteurs de support (SVM)",
    "section": "mlSupervise",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "Hyperplans de séparation, marge maximale, vecteurs de support, marge souple paramètre C, noyaux linéaire, polynomial et RBF.",
    "livrable": "Classifieur SVM avec noyau et mise à l'échelle",
    "prerequisites": [
      "ia-pretraitement",
      "ia-metriques-classification"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-knn-naive-bayes",
    "order": 33,
    "title": "K plus proches voisins et classification bayésienne",
    "section": "mlSupervise",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Distances euclidienne et de Manhattan, voisinage KNN, poids des voisins, théorème de Bayes et Naive Bayes gaussien.",
    "livrable": "Comparaison KNN et Naive Bayes sur texte ou mesures",
    "prerequisites": [
      "ia-pretraitement"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-kmeans",
    "order": 34,
    "title": "Clustering avec l'algorithme des K moyennes",
    "section": "mlNonSupervise",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Apprentissage non supervisé, itérations de Lloyd, inertie, initialisation k means plus plus, méthode du coude et score de silhouette.",
    "livrable": "Segmentation client par K moyennes",
    "prerequisites": [
      "ia-pretraitement"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-clustering-avance",
    "order": 35,
    "title": "Clustering hiérarchique et clustering par densité DBSCAN",
    "section": "mlNonSupervise",
    "level": "Avancé",
    "duration": "1 semaine",
    "description": "Agglomération hiérarchique, dendrogrammes, critères de liaison, DBSCAN, paramètres eps et min_samples, détection d'anomalies.",
    "livrable": "Segmentation non sphérique avec DBSCAN",
    "prerequisites": [
      "ia-kmeans"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-pca",
    "order": 36,
    "title": "Réduction de dimension et analyse en composantes principales",
    "section": "mlNonSupervise",
    "level": "Avancé",
    "duration": "1 semaine",
    "description": "Variance expliquée, composantes principales, décomposition en valeurs singulières, visualisation 2D et réduction de bruit.",
    "livrable": "Projection PCA et compression de caractéristiques",
    "prerequisites": [
      "ia-numpy-vectorisation",
      "ia-pretraitement"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-validation-croisee",
    "order": 37,
    "title": "Validation croisée et recherche d'hyperparamètres",
    "section": "mlNonSupervise",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "KFold, StratifiedKFold, validation croisée imbriquée, GridSearchCV, RandomizedSearchCV et métriques de scoring.",
    "livrable": "Optimisation complète par recherche d'hyperparamètres",
    "prerequisites": [
      "ia-metriques-classification"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-classes-desequilibrees",
    "order": 38,
    "title": "Données déséquilibrées et coût des erreurs",
    "section": "mlNonSupervise",
    "level": "Avancé",
    "duration": "1 semaine",
    "description": "Déséquilibre des classes, poids class_weight, rééchantillonnage, ajustement du seuil de décision et courbes précision rappel.",
    "livrable": "Stratégie complète pour classes rares",
    "prerequisites": [
      "ia-metriques-classification"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-reseaux-neurones",
    "order": 39,
    "title": "Neurones artificiels, perceptron et fonctions d'activation",
    "section": "deepProduction",
    "level": "Intermédiaire à avancé",
    "duration": "1 semaine",
    "description": "Modèle du neurone formel, perceptron simple, fonctions ReLU sigmoïde tanh et softmax, représentation vectorielle.",
    "livrable": "Perceptron codé en NumPy",
    "prerequisites": [
      "ia-numpy-vectorisation"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-mlp-retropropagation",
    "order": 40,
    "title": "Perceptron multicouche et rétropropagation",
    "section": "deepProduction",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "Architecture MLP, couches cachées, algorithme de rétropropagation du gradient, descente de gradient mini batch et MLPClassifier.",
    "livrable": "Réseau de neurones codé à la main en NumPy",
    "prerequisites": [
      "ia-reseaux-neurones",
      "ia-regression-logistique"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-deep-panorama",
    "order": 41,
    "title": "Panorama du Deep Learning : CNN, RNN, Transformers et IA générative",
    "section": "deepProduction",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "Réseaux convolutifs CNN, réseaux récurrents RNN et LSTM, mécanisme d'attention, Transformers, grands modèles de langage et éthique.",
    "livrable": "Démonstration numérique de convolution et d'attention",
    "prerequisites": [
      "ia-mlp-retropropagation"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-mlops-deploiement",
    "order": 42,
    "title": "Sauvegarde, déploiement d'API et MLOps",
    "section": "deepProduction",
    "level": "Avancé",
    "duration": "1 semaine",
    "description": "Persistance avec joblib, sérialisation des pipelines, création d'API de prédiction, conteneurisation Docker, monitoring et éthique de l'IA.",
    "livrable": "Pipeline sauvegardé et script de prédiction réutilisable",
    "prerequisites": [
      "ia-validation-croisee"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-projet-ml",
    "order": 43,
    "title": "Projet intégrateur : pipeline complet de Machine Learning",
    "section": "projets",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "Projet fil rouge couvrant exploration, nettoyage, ingénierie des variables, comparaison de modèles, validation croisée, optimisation et rapport final.",
    "livrable": "Projet ML documenté avec modèle final sauvegardé",
    "prerequisites": [
      "ia-validation-croisee",
      "ia-mlops-deploiement"
    ]
  },
  {
    "track": "ia-big-data",
    "slug": "ia-projet-bigdata",
    "order": 44,
    "title": "Projet intégrateur : analyse Big Data de bout en bout",
    "section": "projets",
    "level": "Avancé",
    "duration": "2 semaines",
    "description": "Projet fil rouge sur des centaines de milliers de lignes simulées : ingestion par chunks, SQL, agrégations, indicateurs, modélisation et synthèse décisionnelle.",
    "livrable": "Plateforme analytique locale reproductible",
    "prerequisites": [
      "ia-pyspark",
      "ia-projet-ml"
    ]
  }
];

export const SECTIONS = [
  { id: 'all', label: 'Tous' },
  { id: 'fondations', label: 'Fondations' },
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'js', label: 'JavaScript' },
  { id: 'pro', label: 'Projet et professionnalisation' },
  { id: 'intermediate', label: 'Intermédiaire' },
  { id: 'advanced', label: 'Avancé' },
  { id: 'project', label: 'Projet' },
  { id: 'visualisation', label: 'Visualisation et statistiques' },
  { id: 'bigdata', label: 'Big Data et données massives' },
  { id: 'mlSupervise', label: 'Apprentissage supervisé' },
  { id: 'mlNonSupervise', label: 'Apprentissage non supervisé et validation' },
  { id: 'deepProduction', label: 'Réseaux de neurones et production' },
  { id: 'projets', label: 'Projets intégrateurs' },
];

const SECTION_LABELS = {
  fondations: 'Fondations',
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
  pro: 'Projet et professionnalisation',
  intermediate: 'Intermédiaire',
  advanced: 'Avancé',
  project: 'Projet',
  visualisation: 'Visualisation et statistiques',
  bigdata: 'Big Data et données massives',
  mlSupervise: 'Apprentissage supervisé',
  mlNonSupervise: 'Apprentissage non supervisé et validation',
  deepProduction: 'Réseaux de neurones et production',
  projets: 'Projets intégrateurs',
};

const SECTION_ORDER = ["fondations","html","css","js","pro","intermediate","advanced","project","visualisation","bigdata","mlSupervise","mlNonSupervise","deepProduction","projets"];

export const sectionLabel = (section) =>
  SECTION_LABELS[section] ??
  (section ? section.charAt(0).toUpperCase() + section.slice(1) : '');

export const sectionsFromModules = (modules) => {
  const present = [...new Set(modules.map((module) => module.section))];
  return [
    ...SECTION_ORDER.filter((id) => present.includes(id)),
    ...present.filter((id) => !SECTION_ORDER.includes(id)),
  ];
};

export const getModulesByTrack = (trackSlug) =>
  MODULES.filter((module) => module.track === trackSlug).sort((a, b) => a.order - b.order);
export const getModuleBySlug = (slug, trackSlug) =>
  MODULES.find((module) => module.slug === slug && (!trackSlug || module.track === trackSlug));

export const isModuleAvailable = (module) =>
  module.track !== 'ia-big-data' || ['fondations', 'visualisation'].includes(module.section);
