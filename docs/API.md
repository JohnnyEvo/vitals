# API Mock - Documentation

Ce projet utilise **json-server** pour simuler une API REST pendant le développement.

## 📁 Structure

```
mock-api/
├── db.json           # Base de données (données mockées)
├── middlewares.cjs   # Middlewares personnalisés (CORS, logging)
└── server.cjs        # Configuration et démarrage du serveur
```

## 🚀 Démarrage

### Lancer l'API seule

```bash
npm run api
```

L'API démarre sur `http://localhost:3001`

### Lancer l'API avec watch (redémarre automatiquement)

```bash
npm run api:watch
```

### Lancer le front-end ET l'API en parallèle (recommandé)

```bash
npm run dev:full
```

Cela démarre :
- **Front-end** sur `http://localhost:5173`
- **API Mock** sur `http://localhost:3001`

## 📚 Ressources disponibles

json-server crée automatiquement des endpoints REST pour chaque collection dans `db.json`.

### Collections disponibles

- **`/api/users`** - Utilisateurs
- **`/api/vitals`** - Signes vitaux
- **`/api/measurements`** - Mesures diverses
- **`/api/notifications`** - Notifications

### Opérations REST standard

Pour chaque collection, les opérations suivantes sont disponibles :

```bash
# GET - Récupérer tous les éléments
GET http://localhost:3001/api/users

# GET - Récupérer un élément par ID
GET http://localhost:3001/api/users/1

# POST - Créer un nouvel élément
POST http://localhost:3001/api/users
Content-Type: application/json

{
  "name": "New User",
  "email": "new@example.com",
  "age": 28,
  "role": "user"
}

# PUT - Remplacer complètement un élément
PUT http://localhost:3001/api/users/1
Content-Type: application/json

{
  "name": "Updated User",
  "email": "updated@example.com",
  "age": 29,
  "role": "admin"
}

# PATCH - Modifier partiellement un élément
PATCH http://localhost:3001/api/users/1
Content-Type: application/json

{
  "age": 31
}

# DELETE - Supprimer un élément
DELETE http://localhost:3001/api/users/1
```

## 🔍 Fonctionnalités de json-server

### Pagination

```bash
# 10 premiers résultats
GET http://localhost:3001/api/users?_page=1&_limit=10

# Headers de réponse incluent :
# - X-Total-Count: nombre total d'éléments
# - Link: liens vers première, dernière, suivante, précédente pages
```

### Tri

```bash
# Trier par nom (ascendant)
GET http://localhost:3001/api/users?_sort=name&_order=asc

# Trier par âge (descendant)
GET http://localhost:3001/api/users?_sort=age&_order=desc

# Trier par plusieurs champs
GET http://localhost:3001/api/users?_sort=role,name&_order=asc,desc
```

### Filtres

```bash
# Filtrer par rôle
GET http://localhost:3001/api/users?role=admin

# Filtrer par âge supérieur à 25
GET http://localhost:3001/api/users?age_gte=25

# Filtrer par âge entre 20 et 30
GET http://localhost:3001/api/users?age_gte=20&age_lte=30

# Recherche full-text
GET http://localhost:3001/api/users?q=john
```

### Opérateurs disponibles

- `_gte` : supérieur ou égal
- `_lte` : inférieur ou égal
- `_ne` : différent de
- `_like` : contient (regex)

### Relations

```bash
# Inclure les relations (expand)
GET http://localhost:3001/api/vitals?_embed=user
GET http://localhost:3001/api/users?_embed=vitals

# Référencer un parent
GET http://localhost:3001/api/vitals?_expand=user
```

### Slice (extraire une portion)

```bash
# Éléments 20 à 30
GET http://localhost:3001/api/users?_start=20&_end=30

# 10 éléments à partir du 20ème
GET http://localhost:3001/api/users?_start=20&_limit=10
```

## 📝 Structure des données

### User

```typescript
interface User {
  id: number
  name: string
  email: string
  age: number
  role: 'admin' | 'user'
  createdAt: string // ISO 8601
}
```

### Vital

```typescript
interface Vital {
  id: number
  userId: number
  heartRate: number
  bloodPressure: {
    systolic: number
    diastolic: number
  }
  temperature: number
  weight: number
  height: number
  timestamp: string // ISO 8601
}
```

### Measurement

```typescript
interface Measurement {
  id: number
  userId: number
  type: 'glucose' | 'steps' | 'sleep' | string
  value: number
  unit: string
  timestamp: string // ISO 8601
  notes?: string
}
```

### Notification

```typescript
interface Notification {
  id: number
  userId: number
  title: string
  message: string
  type: 'reminder' | 'achievement' | 'alert' | string
  read: boolean
  createdAt: string // ISO 8601
}
```

## 🔧 Configuration

### Changer le port

Créez un fichier `.env.local` :

```bash
JSON_SERVER_PORT=3001
```

Ou lancez avec une variable d'environnement :

```bash
JSON_SERVER_PORT=4000 npm run api
```

### Ajouter un délai (simuler latence réseau)

```bash
API_DELAY=500 npm run api  # 500ms de délai
```

### Fichiers de configuration

- **`mock-api/db.json`** : Base de données (données mockées)
- **`mock-api/middlewares.cjs`** : Middlewares personnalisés (CORS, logging)
- **`mock-api/server.cjs`** : Configuration et démarrage du serveur

> **Note** : Les fichiers sont en `.cjs` (CommonJS) car json-server v0.17 n'utilise pas les modules ES

## 📝 Modifier les données

### Éditer db.json

Les données mockées sont dans `mock-api/db.json`. Éditez ce fichier pour ajouter/modifier/supprimer des données.

**Important** : Utilisez `npm run api:watch` pour que les modifications soient prises en compte automatiquement.

### Ajouter une nouvelle collection

Ajoutez simplement une nouvelle clé dans `db.json` :

```json
{
  "users": [...],
  "vitals": [...],
  "maNouvelleDonnee": [
    {
      "id": 1,
      "nom": "Exemple"
    }
  ]
}
```

Elle sera automatiquement disponible sur `/api/maNouvelleDonnee`

### Persistence des modifications

**⚠️ Important** : Les modifications faites via l'API (POST/PUT/DELETE) modifient le fichier `db.json` en temps réel.

- ✅ Les changements sont persistés dans `db.json`
- ⚠️ Pensez à versionner ou sauvegarder `db.json` si nécessaire
- 💡 Utilisez git pour garder une copie de vos données initiales

## 🧪 Tests avec l'API Mock

Dans vos tests Vitest, vous pouvez :

1. **Mocker les appels API** (recommandé pour tests unitaires)
2. **Utiliser l'API mock réelle** (pour tests d'intégration)

```typescript
// tests/api/users.spec.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest'

describe('Users API', () => {
  it('should fetch users', async () => {
    const response = await fetch('http://localhost:3001/api/users')
    const users = await response.json()
    expect(users).toBeInstanceOf(Array)
    expect(users.length).toBeGreaterThan(0)
  })
})
```

## 🌐 CORS

CORS est configuré pour accepter toutes les origines en développement.

Si vous avez des problèmes CORS, vérifiez `mock-api/middlewares.js`.

## 📖 Ressources

- [Documentation json-server](https://github.com/typicode/json-server)
- [Guide complet des routes](https://github.com/typicode/json-server#routes)
- [Exemples d'utilisation](https://github.com/typicode/json-server#examples)

## 💡 Conseils

### Pour le développement

```bash
# Terminal 1 : API avec watch
npm run api:watch

# Terminal 2 : Frontend
npm run dev

# OU tout en un
npm run dev:full
```

### Pour ajouter des endpoints personnalisés

Si vous avez besoin de routes personnalisées, éditez `mock-api/server.cjs` et ajoutez vos routes avant `server.use('/api', router)` :

```javascript
// Routes personnalisées
server.get('/api/custom-endpoint', (req, res) => {
  res.json({ message: 'Custom endpoint' })
})

server.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  // Votre logique personnalisée
  res.json({ token: 'mock-token' })
})
```

### Pour ajouter des données réalistes

Utilisez des générateurs comme :
- [Faker.js](https://fakerjs.dev/)
- [Chance.js](https://chancejs.com/)

Exemple :

```bash
npm install --save-dev @faker-js/faker
```

Puis créez un script pour générer les données.

