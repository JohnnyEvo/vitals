# Documentation Vitals

Bienvenue dans la documentation du projet Vitals.

## 📖 Guides disponibles

### [Guide de Développement](DEVELOPMENT.md)

Guide complet pour développer sur le projet :

- Structure du projet
- Workflow de développement
- Standards de code et conventions
- Configuration des outils
- Build et déploiement mobile
- Debugging et FAQ

### [Guide de Test](TESTING.md)

Documentation complète sur les tests avec Vitest et Testing Library :

- **549 tests** avec **98.82% de couverture**
- Tests unitaires, d'intégration et d'accessibilité
- Tests de sécurité (XSS, sanitization)
- Exemples pratiques de tests de composables, API et formulaires
- Bonnes pratiques et patterns de test
- Mock des dépendances et tests asynchrones

### [Guide CI/CD](CI_CD.md)

Pipeline GitLab CI/CD pour automatiser les builds et déploiements :

- **6 stages** : install, lint, test, build, deploy, post-deploy
- Tests automatiques avec vérification de couverture (≥95%)
- Build multi-environnements (staging, production, mobile)
- Déploiement SSH et AWS S3
- Tests de fumée et notifications Slack
- Configuration complète des variables d'environnement

📋 **[Rapport de vérification CI/CD](CI_CD_VERIFICATION.md)** : Validation complète de la cohérence du pipeline avec le projet

### [API Mock](API.md)

Documentation de l'API de développement avec json-server :

- Démarrage et configuration
- Endpoints disponibles
- Fonctionnalités (pagination, filtres, tri)
- Structure des données
- Exemples d'utilisation

### [Endpoints API](API_ENDPOINTS.md)

Documentation détaillée des endpoints pour l'application Vitals :

- Patients (liste, détail, CRUD)
- Mesures / Signes vitaux (historique, ajout)
- Rendez-vous
- Exemples de requêtes et validation

### [Configuration Capacitor](CAPACITOR_CONFIG.md)

Guide complet de configuration Capacitor pour les plateformes mobiles :

- Configuration Android (manifeste, permissions, build)
- Configuration iOS (Info.plist, certificates, provisioning)
- Plugins recommandés et leur utilisation
- Workflow de développement et débogage
- Mise à jour et maintenance

### [Déploiement Mobile](MOBILE_DEPLOYMENT.md)

Checklist complète pour publier Vitals sur les stores :

- **Phase 1** : Préparation des assets (icônes, captures d'écran)
- **Phase 2** : Informations sur les stores (descriptions, mots-clés)
- **Phase 3** : Configuration technique (signature, build)
- **Phase 4** : Conformité et légal (privacy policy, RGPD, médical)
- **Phase 5** : Tests finaux (fonctionnels, performance, accessibilité)
- **Phase 6** : Soumission (Google Play, App Store)
- **Phase 7** : Post-publication (monitoring, support, mises à jour)

### [Simulation de Rejet App Store](APP_STORE_REJECTION.md)

Scénarios réalistes de rejets avec solutions détaillées :

- **Scénario 1** : Permissions non justifiées
- **Scénario 2** : Métadonnées incomplètes
- **Scénario 3** : Contenu médical non conforme
- Statistiques de rejet et conseils pour les éviter
- Checklist anti-rejet complète

## 🔗 Liens utiles

### Frameworks et outils

- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Capacitor Documentation](https://capacitorjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

### CSS et UI

- [Tailwind CSS](https://tailwindcss.com/)
- [DaisyUI](https://daisyui.com/)

### Tests

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Vue Test Utils](https://test-utils.vuejs.org/)

### State Management & Routing

- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)

## 📝 Contribuer à la documentation

Pour ajouter ou modifier la documentation :

1. Créez ou modifiez un fichier `.md` dans ce dossier
2. Ajoutez un lien dans ce README
3. Mettez à jour le README principal du projet si nécessaire

## 🆘 Besoin d'aide ?

Si vous avez des questions ou suggestions pour améliorer la documentation, n'hésitez pas à créer une issue ou ouvrir une discussion.
