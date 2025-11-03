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

- **`/api/patients`** - Patients et leurs informations médicales
- **`/api/measurements`** - Mesures et signes vitaux (tension artérielle, glycémie, poids, cholestérol, etc.)
- **`/api/appointments`** - Rendez-vous médicaux

> **📖 Documentation détaillée** : Consultez [API_ENDPOINTS.md](API_ENDPOINTS.md) pour tous les endpoints, exemples de requêtes et validation des données.

### Opérations REST standard

Pour chaque collection, les opérations suivantes sont disponibles :

```bash
# GET - Récupérer tous les éléments
GET http://localhost:3001/api/patients

# GET - Récupérer un élément par ID
GET http://localhost:3001/api/patients/1

# POST - Créer un nouvel élément
POST http://localhost:3001/api/patients
Content-Type: application/json

{
  "firstName": "Nouveau",
  "lastName": "Patient",
  "dateOfBirth": "1990-01-01",
  "gender": "M",
  "email": "nouveau@email.com",
  "phone": "06 00 00 00 00",
  "bloodType": "O+",
  "doctor": "Dr. Martin"
}

# PUT - Remplacer complètement un élément
PUT http://localhost:3001/api/patients/1
Content-Type: application/json

{
  "firstName": "Jean",
  "lastName": "Dupont",
  "phone": "06 99 99 99 99",
  ...
}

# PATCH - Modifier partiellement un élément
PATCH http://localhost:3001/api/patients/1
Content-Type: application/json

{
  "phone": "06 99 99 99 99",
  "lastVisit": "2024-11-03T10:00:00.000Z"
}

# DELETE - Supprimer un élément
DELETE http://localhost:3001/api/patients/1
```

## 🔍 Fonctionnalités de json-server

### Pagination

```bash
# 10 premiers résultats
GET http://localhost:3001/api/patients?_page=1&_limit=10

# Headers de réponse incluent :
# - X-Total-Count: nombre total d'éléments
# - Link: liens vers première, dernière, suivante, précédente pages
```

### Tri

```bash
# Trier par nom (ascendant)
GET http://localhost:3001/api/patients?_sort=lastName&_order=asc

# Trier les mesures par date (descendant - plus récentes d'abord)
GET http://localhost:3001/api/measurements?_sort=timestamp&_order=desc

# Trier par plusieurs champs
GET http://localhost:3001/api/patients?_sort=doctor,lastName&_order=asc,asc
```

### Filtres

```bash
# Filtrer par médecin
GET http://localhost:3001/api/patients?doctor=Dr.%20Martin

# Filtrer les mesures d'un patient
GET http://localhost:3001/api/measurements?patientId=1

# Filtrer par type de mesure
GET http://localhost:3001/api/measurements?patientId=1&type=blood_pressure

# Filtrer les rendez-vous par statut
GET http://localhost:3001/api/appointments?status=scheduled

# Recherche full-text
GET http://localhost:3001/api/patients?q=Dupont

# Combiner filtres, tri et limite
GET http://localhost:3001/api/measurements?patientId=1&type=blood_pressure&_sort=timestamp&_order=desc&_limit=10
```

### Opérateurs disponibles

- `_gte` : supérieur ou égal
- `_lte` : inférieur ou égal
- `_ne` : différent de
- `_like` : contient (regex)

### Relations

```bash
# Inclure les mesures d'un patient
GET http://localhost:3001/api/patients/1?_embed=measurements

# Inclure les rendez-vous d'un patient
GET http://localhost:3001/api/patients/1?_embed=appointments

# Référencer un patient depuis une mesure
GET http://localhost:3001/api/measurements/1?_expand=patient
```

### Slice (extraire une portion)

```bash
# Éléments 20 à 30
GET http://localhost:3001/api/measurements?_start=20&_end=30

# 10 mesures à partir de la 20ème
GET http://localhost:3001/api/measurements?_start=20&_limit=10
```

## 📝 Structure des données

### Patient

```typescript
interface Patient {
  id: number
  firstName: string
  lastName: string
  dateOfBirth: string // Format YYYY-MM-DD
  gender: 'M' | 'F'
  email: string
  phone: string
  address: string
  bloodType: string
  allergies: string[]
  medicalHistory: string
  doctor: string
  lastVisit: string // ISO 8601
  createdAt: string // ISO 8601
}
```

### Measurement

```typescript
interface Measurement {
  id: number
  patientId: number
  type: 'blood_pressure' | 'glucose' | 'weight' | 'cholesterol' | 'temperature' | 'heart_rate'
  
  // Pour tension artérielle uniquement
  systolic?: number
  diastolic?: number
  
  // Pour autres mesures
  value?: number
  
  unit: string
  notes: string
  measuredBy: string
  timestamp: string // ISO 8601
}
```

### Appointment

```typescript
interface Appointment {
  id: number
  patientId: number
  doctorName: string
  date: string // ISO 8601
  duration: number // minutes
  reason: string
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show'
  notes: string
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
  "patients": [...],
  "measurements": [...],
  "appointments": [...],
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
// tests/api/patients.spec.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest'

describe('Patients API', () => {
  it('should fetch patients', async () => {
    const response = await fetch('http://localhost:3001/api/patients')
    const patients = await response.json()
    expect(patients).toBeInstanceOf(Array)
    expect(patients.length).toBeGreaterThan(0)
  })
  
  it('should fetch patient measurements', async () => {
    const response = await fetch('http://localhost:3001/api/measurements?patientId=1')
    const measurements = await response.json()
    expect(measurements).toBeInstanceOf(Array)
    expect(measurements.every(m => m.patientId === 1)).toBe(true)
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

