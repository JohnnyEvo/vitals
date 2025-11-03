# Guide de Développement - Vitals

Guide complet pour développer sur le projet Vitals.

## 🚀 Démarrage

### Prérequis
- Node.js 20+ ou 22+
- npm 10+
- Git

### Installation

```bash
# Cloner le projet
git clone <repository-url>
cd vitals

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditez .env si nécessaire

# Lancer le serveur de développement
npm run dev
```

Le serveur démarre sur `http://localhost:5173`

## 📁 Structure du projet

```
vitals/
├── src/                    # Code source de l'application
│   ├── components/         # Composants Vue réutilisables
│   ├── assets/            # Images, fonts, etc.
│   ├── main.ts            # Point d'entrée
│   ├── App.vue            # Composant racine
│   └── style.css          # Styles globaux
│
├── tests/                  # Tests unitaires et d'intégration
│   └── components/        # Tests des composants
│
├── docs/                   # Documentation
│   ├── README.md          # Index documentation
│   ├── TESTING.md         # Guide des tests
│   └── DEVELOPMENT.md     # Ce fichier
│
├── android/               # Application Android (Capacitor)
├── ios/                   # Application iOS (Capacitor)
├── public/                # Assets publics statiques
│
├── vite.config.js         # Configuration Vite
├── tsconfig.json          # Configuration TypeScript
├── eslint.config.js       # Configuration ESLint
├── .prettierrc.json       # Configuration Prettier
└── vitest.setup.ts        # Configuration Vitest
```

## 💻 Workflow de développement

### 1. Créer une nouvelle fonctionnalité

```bash
# 1. Créer une branche
git checkout -b feature/ma-fonctionnalite

# 2. Développer
# Écrivez votre code dans src/

# 3. Linter et formater
npm run lint
npm run format

# 4. Écrire des tests
# Créez vos tests dans tests/

# 5. Vérifier que tout fonctionne
npm run test:run
npm run build
```

### 2. Organisation du code

#### Composants Vue
```typescript
// src/components/MyComponent.vue
<script setup lang="ts">
import { ref, computed } from 'vue'

// Props
const props = defineProps<{
  title: string
}>()

// State
const count = ref(0)

// Computed
const doubleCount = computed(() => count.value * 2)

// Methods
function increment() {
  count.value++
}
</script>

<template>
  <div>
    <h1>{{ props.title }}</h1>
    <p>Count: {{ count }} (Double: {{ doubleCount }})</p>
    <button @click="increment">Increment</button>
  </div>
</template>

<style scoped>
/* Styles spécifiques au composant */
</style>
```

### 3. Standards de code

#### Naming Conventions
- **Composants** : PascalCase (`MyComponent.vue`)
- **Fichiers TS/JS** : camelCase (`myUtils.ts`)
- **Constantes** : UPPER_SNAKE_CASE (`API_URL`)
- **Fonctions** : camelCase (`fetchData()`)
- **Interfaces/Types** : PascalCase (`interface User {}`)

#### Structure des fichiers
```typescript
// 1. Imports
import { ref } from 'vue'
import type { User } from './types'

// 2. Types/Interfaces
interface MyComponentProps {
  title: string
}

// 3. Constantes
const MAX_ITEMS = 10

// 4. Composant ou logique
export default function useMyLogic() {
  // ...
}
```

### 4. Linting et Formatting

Le projet utilise ESLint et Prettier pour maintenir la qualité du code.

```bash
# Linter avec auto-fix
npm run lint

# Formater le code
npm run format
```

#### Configuration ESLint
- **Règles Vue 3** : Activées
- **TypeScript** : Mode strict
- **Prettier** : Intégré

#### Configuration Prettier
- **Semi** : false (pas de point-virgule)
- **Single Quote** : true (guillemets simples)
- **Tab Width** : 2 espaces
- **Print Width** : 100 caractères
- **Trailing Comma** : ES5

### 5. Tests

Consultez [TESTING.md](./TESTING.md) pour plus de détails.

```bash
# Tests en mode watch
npm test

# Tests une seule fois
npm run test:run

# Coverage
npm run test:coverage
```

#### Où écrire les tests
- Tests unitaires : `tests/components/`
- Un fichier de test par composant
- Format : `ComponentName.spec.ts` ou `ComponentName.vitest.spec.ts`

## 🔧 Configuration

### Variables d'environnement

Le projet utilise des variables d'environnement pour la configuration.

**Fichiers** :
- `.env.example` : Template avec toutes les variables disponibles (versionné)
- `.env` : Vos variables locales (ignoré par git)
- `.env.local` : Override pour variables spécifiques (ignoré par git)

**Configuration initiale** :
```bash
cp .env.example .env
```

**Variables disponibles** :

#### Application
- `VITE_APP_NAME` : Nom de l'application (défaut: "Vitals")
- `VITE_APP_VERSION` : Version de l'application (défaut: "0.0.0")

#### API
- `VITE_API_URL` : URL de l'API backend (défaut: "http://localhost:3001/api")

#### Features
- `VITE_ENABLE_ANALYTICS` : Activer les analytics (true/false)
- `VITE_ENABLE_DEBUG` : Mode debug (true/false)

#### JSON Server (API Mock)
- `JSON_SERVER_PORT` : Port du serveur mock (défaut: 3001)
- `API_DELAY` : Délai artificiel en ms pour simuler latence (optionnel)

**Note** : Les variables préfixées par `VITE_` sont accessibles dans le code frontend via `import.meta.env.VITE_*`

### TypeScript

Configuration dans `tsconfig.json` :
- **Module Resolution** : bundler
- **Strict Mode** : activé
- **Skip Lib Check** : activé
- **Alias @ configuré** : `@/` pointe vers `src/`

### Vite

Configuration dans `vite.config.js` :
- Plugins : Vue, Tailwind CSS
- Alias : `@` vers `src/`
- Tests : Vitest avec happy-dom

## 📱 Développement Mobile

### Android

```bash
# Synchroniser avec Android
npx cap sync android

# Ouvrir dans Android Studio
npx cap open android

# Build l'app web puis sync
npm run build
npx cap copy android
npx cap sync android
```

### iOS

```bash
# Synchroniser avec iOS
npx cap sync ios

# Ouvrir dans Xcode
npx cap open ios

# Build l'app web puis sync
npm run build
npx cap copy ios
npx cap sync ios
```

## 🐛 Debugging

### Vue DevTools
Installez l'extension Vue DevTools pour Chrome/Firefox

### Vite
- HMR (Hot Module Replacement) activé par défaut
- Les erreurs s'affichent dans le navigateur

### Tests
```bash
# Mode UI pour débugger les tests
npm run test:ui
```

## 🚢 Build et Déploiement

### Build Web

```bash
# Build pour la production
npm run build

# Preview du build
npm run preview
```

Le build est généré dans `dist/`

### Build Mobile

Voir la section "Développement Mobile" ci-dessus.

## 📚 Ressources

### Documentation officielle
- [Vue 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Capacitor](https://capacitorjs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
- [Vitest](https://vitest.dev/)

### Outils
- [Vue DevTools](https://devtools.vuejs.org/)
- [Vite Plugin Vue](https://github.com/vitejs/vite-plugin-vue)

## 🤝 Contribution

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Commitez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

### Commits

Utilisez des messages de commit clairs :
- `feat: nouvelle fonctionnalité`
- `fix: correction de bug`
- `docs: mise à jour documentation`
- `style: formatage du code`
- `refactor: refactoring`
- `test: ajout/modification de tests`
- `chore: tâches de maintenance`

## ❓ FAQ

### Le serveur de développement ne démarre pas
```bash
# Nettoyer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Les tests échouent
```bash
# Vérifier la configuration Vitest
npm run test:run -- --reporter=verbose
```

### ESLint trouve trop d'erreurs
```bash
# Lancer avec --fix
npm run lint
```

### Le build échoue
```bash
# Vérifier les erreurs TypeScript
npx vue-tsc --noEmit
```

