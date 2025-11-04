# Rapport Technique - Application Vitals

## Outils et Environnement de Travail

### Stack Technique

- **Framework Frontend** : Vue 3 (Composition API avec `<script setup>`)
- **Langage** : TypeScript pour la sécurité de type
- **Routage** : Vue Router avec navigation déclarative
- **Internationalisation** : Vue I18n pour le support multilingue (français)
- **Gestion d'État** : Pinia pour le state management (store de stockage local)
- **Validation de Formulaires** : @regle/core pour validation réactive avec règles personnalisées
- **Tests** : Vitest + Testing Library Vue pour tests unitaires et d'intégration
- **Build & Dev** : Vite pour un développement rapide et un build optimisé
- **Mobile** : Capacitor pour le déploiement iOS/Android

### Architecture

- **Pattern composable** : logique réutilisable encapsulée dans des composables
- **Séparation des responsabilités** : procedures (API), composables (logique métier), components (UI)
- **Storage hybride** : API REST + localStorage pour fonctionnement offline

## Défis Rencontrés et Solutions

### 1. Couverture de Tests Complète (98.82%)

**Défi** : Atteindre une couverture proche de 100% en créant tous les tests manquants.

**Solution** :

- Création de 3 fichiers de tests complets (Dialog, FormMeasurePatient, i18n)
- Ajout de 128 nouveaux tests pour couvrir les fonctions non testées
- Tests des cas limites et edge cases (XSS, valeurs négatives, caractères spéciaux)
- Tests d'accessibilité (ARIA, rôles sémantiques, navigation clavier)

### 2. Tests des Composants Dialog avec Éléments Cachés

**Défi** : Les éléments à l'intérieur d'un `<dialog>` non ouvert ne sont pas accessibles par défaut.

**Solution** : Utilisation de l'option `{ hidden: true }` dans les queries Testing Library pour accéder aux éléments masqués.

```typescript
screen.getByRole("button", { hidden: true });
```

### 3. Tests de Validation de Formulaires

**Défi** : Tester les états de validation complexes avec @regle/core et la validation asynchrone.

**Solution** :

- Utilisation de `waitFor` pour attendre les états de validation
- Tests des valeurs par défaut valides du formulaire
- Vérification des états disabled/enabled du bouton submit

### 4. Mock des Stores et Composables

**Défi** : Tester les interactions entre composables, stores et procedures.

**Solution** :

- Mock centralisé des dépendances externes
- Utilisation de `vi.mocked()` pour le typage TypeScript
- Tests d'intégration avec le vrai store Pinia pour les flux complets

### 5. Tests de Création de Mesures (POST)

**Défi** : Couvrir la fonction `createMeasurement` non testée (14 nouveaux tests).

**Solution** :

- Tests de la requête POST avec headers corrects
- Tests des erreurs HTTP (400, 404, 500)
- Tests des cas edge (erreurs réseau, données minimales/maximales)

## Améliorations pour une Application Réelle

### Sécurité

1. **Authentification & Autorisation**

   - Implémenter JWT ou OAuth2 pour l'authentification
   - Vérifier les permissions côté API (RBAC - Role Based Access Control)
   - Protéger les routes sensibles avec des guards

2. **Protection des Données Sensibles**

   - Chiffrement des données médicales au repos et en transit (HTTPS obligatoire)
   - Conformité RGPD et normes HIPAA pour les données de santé
   - Anonymisation des données dans les logs
   - Pas de stockage de données sensibles en localStorage (utiliser IndexedDB chiffré)

3. **Validation et Sanitization**

   - Validation côté serveur (jamais faire confiance au client)
   - Sanitization des entrées pour prévenir les injections SQL/XSS
   - Content Security Policy (CSP) headers
   - Rate limiting sur les API endpoints

4. **Audit et Traçabilité**
   - Logs d'accès aux données patients
   - Traçabilité des modifications (qui, quand, quoi)

### Performance

1. **Optimisation du Chargement**

   - Code splitting par route (lazy loading)
   - Tree shaking pour réduire la taille du bundle
   - Compression Brotli/Gzip des assets

2. **Optimisation des Requêtes**

   - Pagination des listes de patients/mesures
   - Infinite scroll ou virtual scrolling pour grandes listes
   - Cache HTTP avec stratégies stale-while-revalidate

3. **Gestion du State**

   - Normalisation des données (éviter duplication)
   - Memoization avec `computed` pour calculs coûteux
   - Debouncing des recherches et filtres
   - Web Workers pour calculs intensifs

4. **Monitoring**
   - Suivi des performances (Web Vitals: LCP, FID, CLS)
   - Error tracking (Sentry, Bugsnag)
   - Analytics utilisateur pour identifier les points de friction

### Infrastructure

1. **CI/CD**

   - Tests automatiques sur chaque PR
   - Déploiement automatique
   - Smoke tests post-déploiement

2. **Monitoring & Logging**

   - Logs centralisés
   - Alertes automatiques sur erreurs

3. **Backup & Disaster Recovery**
   - Backups quotidiens automatisés
   - Plan de reprise après sinistre 

