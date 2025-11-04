# Guide CI/CD - GitLab

Ce document décrit le pipeline CI/CD configuré pour l'application Vitals.

## 📋 Vue d'ensemble du Pipeline

Le pipeline GitLab CI/CD est composé de **6 stages** :

```
install → lint → test → build → deploy → post-deploy
```

### Stages détaillés

1. **Install** : Installation des dépendances npm
2. **Lint** : Vérification du code (ESLint, Prettier, TypeScript)
3. **Test** : Exécution des tests unitaires et vérification de la couverture
4. **Build** : Compilation de l'application (web, Android, iOS)
5. **Deploy** : Déploiement sur les environnements (staging, production)
6. **Post-Deploy** : Tests de fumée et notifications

## 🔧 Configuration Requise

### Variables d'Environnement GitLab

Configurez ces variables dans **Settings > CI/CD > Variables** :

#### Pour le déploiement SSH

```bash
# Clé SSH privée pour le déploiement
SSH_PRIVATE_KEY         # Clé privée SSH (protégée, masquée)

# Configuration Staging
STAGING_SERVER          # staging.vitals.example.com
STAGING_USER            # deploy
STAGING_PATH            # /var/www/vitals-staging

# Configuration Production
PRODUCTION_SERVER       # vitals.example.com
PRODUCTION_USER         # deploy
PRODUCTION_PATH         # /var/www/vitals-production
```

#### Pour le déploiement AWS S3 (optionnel)

```bash
AWS_ACCESS_KEY_ID           # Clé d'accès AWS (protégée, masquée)
AWS_SECRET_ACCESS_KEY       # Clé secrète AWS (protégée, masquée)
AWS_DEFAULT_REGION          # eu-west-1
S3_BUCKET_PRODUCTION        # vitals-production
CLOUDFRONT_DISTRIBUTION_ID  # E1234ABCD5678
```

#### Notifications Slack (optionnel)

```bash
SLACK_WEBHOOK_URL       # URL du webhook Slack (protégée, masquée)
```

### Génération de la clé SSH

```bash
# Générer une paire de clés SSH
ssh-keygen -t rsa -b 4096 -C "gitlab-ci@vitals" -f gitlab_deploy_key

# Copier la clé publique sur le serveur
ssh-copy-id -i gitlab_deploy_key.pub deploy@staging.vitals.example.com
ssh-copy-id -i gitlab_deploy_key.pub deploy@vitals.example.com

# Ajouter la clé privée dans GitLab
cat gitlab_deploy_key  # Copier le contenu dans SSH_PRIVATE_KEY
```

## 🚀 Jobs du Pipeline

### Stage: Install

#### `install:dependencies`

- Installe les dépendances npm avec `npm ci`
- Cache les dépendances pour accélérer les builds suivants
- S'exécute sur toutes les branches et merge requests

### Stage: Lint

#### `lint:eslint`

- Vérifie la qualité du code avec ESLint
- Bloque le pipeline en cas d'erreur
- S'exécute sur les merge requests et branches principales

#### `lint:prettier`

- Vérifie le formatage du code
- Permet l'échec (warning uniquement)

#### `lint:typescript`

- Vérifie les types TypeScript avec `tsc --noEmit`
- Bloque le pipeline en cas d'erreur

### Stage: Test

#### `test:unit`

- Exécute tous les tests unitaires (549 tests)
- Génère un rapport de couverture
- Affiche le pourcentage de couverture dans GitLab

#### `test:coverage`

- Vérifie que la couverture est ≥ 95%
- Bloque le pipeline si la couverture est insuffisante
- S'exécute uniquement sur `main` et `develop`

### Stage: Build

#### `build:web`

- Compile l'application web avec Vite
- Génère les fichiers optimisés dans `dist/`
- Artefacts conservés 1 semaine

#### `build:web:staging`

- Build spécifique pour l'environnement de staging
- Configure l'URL API de staging
- Artefacts conservés 3 jours

#### `build:web:production`

- Build optimisé pour la production
- Configure l'URL API de production
- Artefacts conservés 1 mois

#### `build:android` (manuel)

- Compile l'application Android avec Gradle
- Génère l'APK release
- Nécessite un tag Git
- Job manuel à déclencher

#### `build:ios` (manuel)

- Prépare le projet iOS pour Xcode
- Job manuel car le build final nécessite macOS

### Stage: Deploy

#### `deploy:staging` (manuel)

- Déploie sur l'environnement de staging
- Utilise rsync via SSH
- S'exécute sur la branche `develop`
- Job manuel pour contrôle

#### `deploy:production` (manuel)

- Déploie sur l'environnement de production
- Utilise rsync via SSH
- S'exécute sur `main` et les tags
- Job manuel pour sécurité

#### `deploy:s3:production` (manuel, optionnel)

- Alternative : déploiement sur AWS S3
- Invalide le cache CloudFront
- Nécessite configuration AWS

### Stage: Post-Deploy

#### `smoke-test:staging`

- Vérifie que staging répond avec HTTP 200
- S'exécute automatiquement après le déploiement

#### `smoke-test:production`

- Vérifie que production répond avec HTTP 200
- S'exécute automatiquement après le déploiement

#### `notify:success` / `notify:failure`

- Envoie des notifications Slack
- Informe l'équipe du résultat du pipeline

## 📊 Workflow par Branche

### Branche de feature (`feature/*`)

```
install → lint → test
```

### Branche `develop`

```
install → lint → test → build:staging → deploy:staging (manuel) → smoke-test
```

### Branche `main`

```
install → lint → test:coverage → build:production → deploy:production (manuel) → smoke-test
```

### Tag (release)

```
install → lint → test:coverage → build (web + mobile) → deploy:production (manuel)
```

## 🎯 Bonnes Pratiques

### Merge Requests

1. Le pipeline doit passer en **vert** avant fusion
2. La couverture de tests doit être ≥ 95%
3. Pas d'erreurs ESLint ou TypeScript

### Déploiements

1. **Staging** : Déployer automatiquement les features pour validation
2. **Production** : Toujours déployer depuis `main` ou un tag
3. **Mobile** : Créer un tag versionné (ex: `v1.0.0`) avant build

### Optimisations

1. **Cache** : Les `node_modules` sont mis en cache entre les jobs
2. **Artefacts** : Réutilisation des builds entre stages
3. **Parallélisation** : Lint et tests s'exécutent en parallèle

## 🐛 Dépannage

### Pipeline bloqué au stage `install`

```bash
# Vérifier la validité du package-lock.json
npm install --package-lock-only
```

### Tests échouent en CI mais passent localement

```bash
# Vérifier les variables d'environnement
# Utiliser les mêmes versions Node.js
nvm use 20
```

### Déploiement SSH échoue

```bash
# Vérifier la connexion SSH
ssh -i gitlab_deploy_key deploy@staging.vitals.example.com

# Vérifier les permissions
chmod 600 gitlab_deploy_key
```

### Coverage threshold non atteint

```bash
# Lancer localement pour identifier les fichiers non couverts
npm run test:coverage

# Voir le rapport détaillé
open vitals/coverage/index.html
```

## 📈 Métriques et Monitoring

Le pipeline collecte les métriques suivantes :

- **Couverture de tests** : Affichée dans les merge requests
- **Temps d'exécution** : Visible dans l'historique du pipeline
- **Taille du build** : Affichée dans les logs
- **Taux de succès** : Statistiques GitLab

## 🔒 Sécurité

### Variables Sensibles

- Toujours marquer les variables comme **Protected** et **Masked**
- Ne jamais commiter de secrets dans le code
- Utiliser GitLab CI/CD Variables pour tous les credentials

### Branches Protégées

Configurez `main` et `develop` comme branches protégées :

- Merge requests obligatoires
- Approbations requises
- Pipeline doit passer

### Déploiements

- Les déploiements production nécessitent un tag ou la branche `main`
- Jobs manuels pour contrôle humain
- Smoke tests automatiques après déploiement

## 📚 Ressources

- [GitLab CI/CD Documentation](https://docs.gitlab.com/ee/ci/)
- [GitLab CI/CD Variables](https://docs.gitlab.com/ee/ci/variables/)
- [GitLab Environments](https://docs.gitlab.com/ee/ci/environments/)
- [GitLab Artifacts](https://docs.gitlab.com/ee/ci/pipelines/job_artifacts.html)

## 🆘 Support

En cas de problème avec le pipeline :

1. Consulter les logs du job échoué dans GitLab
2. Vérifier la configuration des variables
3. Tester localement avec les mêmes commandes
4. Consulter ce guide pour les solutions communes

---

**Note** : Ce pipeline est conçu pour être adapté selon les besoins spécifiques du projet et de l'infrastructure.
