# Vitals

Application mobile Vue 3 + Vite avec Capacitor.

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Build pour la production
npm run build
```

## 🧪 Tests

```bash
# Lancer les tests en mode watch
npm test

# Lancer les tests avec l'interface UI
npm run test:ui

# Générer un rapport de couverture
npm run test:coverage
```

## 📚 Documentation

- **[Guide de Test](docs/TESTING.md)** - Documentation complète sur les tests avec Vitest et Testing Library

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

- **Vue 3** - Framework JavaScript progressif
- **Vite** - Build tool rapide
- **TypeScript** - Typage statique
- **Capacitor** - Framework d'applications natives
- **Tailwind CSS** - Framework CSS utility-first
- **Pinia** - State management
- **Vue Router** - Routing
- **Vitest** - Framework de test
- **Testing Library** - Utilities de test centrées utilisateur

## 📱 Build Mobile

```bash
# Synchroniser avec les plateformes natives
npx cap sync

# Ouvrir dans Android Studio
npx cap open android

# Ouvrir dans Xcode
npx cap open ios
```
