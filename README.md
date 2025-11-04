# Vitals

Application mobile Vue 3 + Vite avec Capacitor.

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env

# Démarrer le serveur de développement
npm run dev

# Démarrer le frontend + API mock en parallèle (recommandé)
npm run dev:full

# OU séparer front et API dans 2 terminaux
# Terminal 1
npm run dev
# Terminal 2
npm run api

# Build pour la production
npm run build
```

## 🧪 Tests

Le projet dispose d'une **couverture de tests complète de 98.82%** avec **549 tests** couvrant :

- ✅ Composants Vue (UI et logique)
- ✅ Composables (logique métier réutilisable)
- ✅ Procedures (appels API)
- ✅ Stores (gestion d'état)
- ✅ Utils (fonctions utilitaires)
- ✅ Plugins (i18n, router)
- ✅ Tests d'accessibilité (ARIA, navigation clavier)
- ✅ Tests de sécurité (XSS, sanitization)

```bash
# Lancer les tests en mode watch
npm test

# Lancer les tests avec l'interface UI
npm run test:ui

# Lancer les tests une seule fois
npm run test:run

# Générer un rapport de couverture
npm run test:coverage
```

Voir [docs/TESTING.md](docs/TESTING.md) pour le guide complet des tests.

## 🔍 Qualité du code

```bash
# Linter le code avec ESLint (auto-fix)
npm run lint

# Formater le code avec Prettier
npm run format
```

## 🌐 API Mock

Le projet inclut une API mock basée sur json-server pour le développement.

```bash
# Lancer l'API seule
npm run api

# Lancer avec auto-reload
npm run api:watch
```

**URL** : `http://localhost:3001`

**Endpoints principaux** :

- `/api/patients` - Gestion des patients
- `/api/measurements` - Mesures et signes vitaux (tension, glycémie, poids, etc.)
- `/api/appointments` - Rendez-vous médicaux

Voir [docs/API.md](docs/API.md) et [docs/API_ENDPOINTS.md](docs/API_ENDPOINTS.md) pour la documentation complète.

## 📚 Documentation

Consultez le dossier `docs/` pour la documentation complète :

- **[Index de la documentation](docs/README.md)** - Vue d'ensemble de toute la documentation
- **[Guide de Développement](docs/DEVELOPMENT.md)** - Workflow, standards et bonnes pratiques
- **[Guide de Test](docs/TESTING.md)** - Tests avec Vitest et Testing Library (98.82% couverture)
- **[CI/CD Pipeline](docs/CI_CD.md)** - Pipeline GitLab pour automatisation des builds et déploiements
- **[Déploiement Mobile](docs/MOBILE_DEPLOYMENT.md)** - Checklist complète pour publier sur les stores
- **[Configuration Capacitor](docs/CAPACITOR_CONFIG.md)** - Guide de configuration Android/iOS
- **[API Mock](docs/API.md)** - Documentation de l'API de développement (json-server)

## 📁 Structure du projet

```
vitals/
├── src/              # Code source de l'application
│   ├── components/   # Composants Vue
│   ├── assets/       # Assets statiques
│   └── main.ts       # Point d'entrée
├── tests/            # Tests unitaires et d'intégration
│   └── components/   # Tests des composants
├── docs/             # Documentation
├── android/          # Projet Android (Capacitor)
├── ios/              # Projet iOS (Capacitor)
└── public/           # Fichiers publics statiques
```

## 🛠️ Technologies

### Framework & Build

- **Vue 3** (v3.5.22) - Framework JavaScript progressif
- **Vite** (v7.1.12) - Build tool ultra-rapide
- **TypeScript** (v5.9.3) - Typage statique

### Mobile

- **Capacitor** (v7.4.4) - Framework d'applications natives cross-platform

### State Management & Routing

- **Pinia** (v3.0.3) - Store state management
- **Vue Router** (v4.6.3) - Routing officiel Vue

### Styling

- **Tailwind CSS** (v4.1.16) - Framework CSS utility-first
- **DaisyUI** (v5.4.2) - Composants UI pour Tailwind

### Testing

- **Vitest** (v3.2.4) - Framework de test ultra-rapide
- **Testing Library** (v8.1.0) - Tests centrés utilisateur
- **Happy DOM** (v20.0.10) - Environnement DOM léger
- **Couverture** : 98.82% (549 tests passants)

### Code Quality

- **ESLint** (v9.39.0) - Linter JavaScript/TypeScript
- **Prettier** (v3.6.2) - Formatage automatique du code

## 📱 Déploiement Mobile

### Build pour le Développement

```bash
# Synchroniser avec les plateformes natives
npx cap sync

# Ouvrir dans Android Studio
npx cap open android

# Ouvrir dans Xcode (macOS uniquement)
npx cap open ios
```

### Guides de Publication

Le projet dispose d'une documentation complète pour publier l'application sur les stores :

- 📋 **[Checklist de Déploiement Mobile](docs/MOBILE_DEPLOYMENT.md)** - Guide complet en 7 phases pour publier sur Google Play et App Store (préparation des assets, configuration technique, conformité, tests, soumission)

- ⚙️ **[Configuration Capacitor](docs/CAPACITOR_CONFIG.md)** - Configuration détaillée d'Android et iOS (permissions, build, plugins, débogage)

- 🚫 **[Simulation de Rejet App Store](docs/APP_STORE_REJECTION.md)** - Scénarios réels de rejets avec solutions (permissions, métadonnées, conformité médicale)

**Délai estimé** : 3-5 semaines de la préparation à la publication
