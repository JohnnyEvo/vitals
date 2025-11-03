# Endpoints API - Vitals

Documentation des endpoints disponibles pour l'application Vitals.

## 🏥 Patients

### GET /api/patients
Récupérer la liste de tous les patients

**Réponse** :
```json
[
  {
    "id": 1,
    "firstName": "Jean",
    "lastName": "Dupont",
    "dateOfBirth": "1965-03-15",
    "gender": "M",
    "email": "jean.dupont@email.com",
    "phone": "06 12 34 56 78",
    "address": "12 rue de la Santé, 75013 Paris",
    "bloodType": "A+",
    "allergies": ["Pénicilline"],
    "medicalHistory": "Hypertension, Diabète type 2",
    "doctor": "Dr. Martin",
    "lastVisit": "2024-10-28T14:30:00.000Z",
    "createdAt": "2023-01-10T09:00:00.000Z"
  }
]
```

### GET /api/patients/:id
Récupérer un patient spécifique

**Exemple** : `GET /api/patients/1`

### GET /api/patients?doctor=Dr.%20Martin
Filtrer les patients par médecin

### POST /api/patients
Créer un nouveau patient

**Body** :
```json
{
  "firstName": "Nouveau",
  "lastName": "Patient",
  "dateOfBirth": "1990-01-01",
  "gender": "M",
  "email": "nouveau@email.com",
  "phone": "06 00 00 00 00",
  "address": "Adresse complète",
  "bloodType": "O+",
  "allergies": [],
  "medicalHistory": "",
  "doctor": "Dr. Martin"
}
```

### PUT /api/patients/:id
Mettre à jour complètement un patient

### PATCH /api/patients/:id
Mettre à jour partiellement un patient

**Body** :
```json
{
  "phone": "06 99 99 99 99",
  "lastVisit": "2024-11-03T10:00:00.000Z"
}
```

### DELETE /api/patients/:id
Supprimer un patient

## 📊 Mesures (Measurements)

### GET /api/measurements
Récupérer toutes les mesures

### GET /api/measurements/:id
Récupérer une mesure spécifique

### GET /api/measurements?patientId=1
Récupérer toutes les mesures d'un patient

**Réponse** :
```json
[
  {
    "id": 1,
    "patientId": 1,
    "type": "blood_pressure",
    "systolic": 145,
    "diastolic": 92,
    "unit": "mmHg",
    "notes": "Pression élevée",
    "measuredBy": "Dr. Martin",
    "timestamp": "2024-11-03T09:00:00.000Z"
  }
]
```

### GET /api/measurements?patientId=1&type=blood_pressure
Filtrer par patient ET type de mesure

**Types de mesures disponibles** :
- `blood_pressure` : Tension artérielle (systolic/diastolic)
- `glucose` : Glycémie (value)
- `weight` : Poids (value)
- `cholesterol` : Cholestérol (value)
- `temperature` : Température (value)
- `heart_rate` : Rythme cardiaque (value)

### GET /api/measurements?patientId=1&_sort=timestamp&_order=desc
Trier les mesures par date (plus récentes d'abord)

### POST /api/measurements
Ajouter une nouvelle mesure

**Body pour tension artérielle** :
```json
{
  "patientId": 1,
  "type": "blood_pressure",
  "systolic": 130,
  "diastolic": 85,
  "unit": "mmHg",
  "notes": "Contrôle de routine",
  "measuredBy": "Dr. Martin",
  "timestamp": "2024-11-03T14:00:00.000Z"
}
```

**Body pour autre mesure** :
```json
{
  "patientId": 1,
  "type": "glucose",
  "value": 105,
  "unit": "mg/dL",
  "notes": "À jeun",
  "measuredBy": "Infirmière Claire",
  "timestamp": "2024-11-03T08:00:00.000Z"
}
```

### PUT /api/measurements/:id
Mettre à jour complètement une mesure

### PATCH /api/measurements/:id
Mettre à jour partiellement une mesure

### DELETE /api/measurements/:id
Supprimer une mesure

## 📅 Rendez-vous (Appointments)

### GET /api/appointments
Récupérer tous les rendez-vous

### GET /api/appointments/:id
Récupérer un rendez-vous spécifique

### GET /api/appointments?patientId=1
Récupérer les rendez-vous d'un patient

**Réponse** :
```json
[
  {
    "id": 1,
    "patientId": 1,
    "doctorName": "Dr. Martin",
    "date": "2024-11-10T14:00:00.000Z",
    "duration": 30,
    "reason": "Contrôle tension artérielle",
    "status": "scheduled",
    "notes": ""
  }
]
```

### GET /api/appointments?status=scheduled
Filtrer par statut

**Status disponibles** :
- `scheduled` : Prévu
- `completed` : Terminé
- `cancelled` : Annulé
- `no_show` : Non présenté

### POST /api/appointments
Créer un nouveau rendez-vous

**Body** :
```json
{
  "patientId": 1,
  "doctorName": "Dr. Martin",
  "date": "2024-11-15T10:00:00.000Z",
  "duration": 30,
  "reason": "Consultation",
  "status": "scheduled",
  "notes": ""
}
```

## 📈 Exemples de requêtes avancées

### Récupérer l'historique complet d'un patient

```bash
# 1. Infos patient
GET /api/patients/1

# 2. Toutes ses mesures triées par date
GET /api/measurements?patientId=1&_sort=timestamp&_order=desc

# 3. Ses rendez-vous à venir
GET /api/appointments?patientId=1&status=scheduled&_sort=date&_order=asc
```

### Récupérer uniquement les tensions artérielles d'un patient

```bash
GET /api/measurements?patientId=1&type=blood_pressure&_sort=timestamp&_order=desc&_limit=10
```

### Pagination

```bash
# Page 1 (10 premiers patients)
GET /api/patients?_page=1&_limit=10

# Page 2
GET /api/patients?_page=2&_limit=10
```

### Recherche

```bash
# Rechercher un patient par nom
GET /api/patients?q=Dupont

# Rechercher dans toutes les mesures
GET /api/measurements?q=Dr.%20Martin
```

## 🔢 Statistiques (Calculées côté frontend)

Exemples de calculs à faire côté client :

### Moyenne de tension sur 7 jours

```javascript
const measurements = await fetch('/api/measurements?patientId=1&type=blood_pressure&_sort=timestamp&_order=desc&_limit=7')
const data = await measurements.json()

const avgSystolic = data.reduce((sum, m) => sum + m.systolic, 0) / data.length
const avgDiastolic = data.reduce((sum, m) => sum + m.diastolic, 0) / data.length
```

### Dernière mesure

```javascript
const lastMeasurement = await fetch('/api/measurements?patientId=1&_sort=timestamp&_order=desc&_limit=1')
```

## 🔐 Validation des données

### Validation pour POST /api/measurements

**Champs obligatoires** :
- `patientId` (number)
- `type` (string)
- `unit` (string)
- `timestamp` (ISO 8601 date string)
- `measuredBy` (string)

**Pour type="blood_pressure"** :
- `systolic` (number, 70-250)
- `diastolic` (number, 40-150)

**Pour autres types** :
- `value` (number, > 0)

**Champs optionnels** :
- `notes` (string)

### Validation pour POST /api/patients

**Champs obligatoires** :
- `firstName` (string, min 2 caractères)
- `lastName` (string, min 2 caractères)
- `dateOfBirth` (date, format YYYY-MM-DD)
- `gender` (string, "M" ou "F")
- `email` (email valide)
- `phone` (string)
- `doctor` (string)

**Champs optionnels** :
- `address`
- `bloodType`
- `allergies` (array)
- `medicalHistory`

## 📝 Notes

- Toutes les dates sont au format ISO 8601
- Les modifications via l'API sont persistées dans `mock-api/db.json`
- CORS est activé pour tous les domaines en développement
- Le serveur log toutes les requêtes dans la console

