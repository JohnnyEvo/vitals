# Guide de Test - Vitals

Ce projet utilise **Vitest** et **Testing Library** pour les tests.

## 📊 Couverture Actuelle

- **549 tests** couvrant toute l'application
- **98.82%** de couverture de code
- **100%** sur les composables, procedures, stores, utils et plugins
- Tests d'accessibilité, de sécurité et de cas limites

## 📦 Dépendances

Toutes les dépendances sont déjà installées :

- ✅ `vitest` - Framework de test
- ✅ `@testing-library/vue` - Testing utilities pour Vue
- ✅ `@testing-library/jest-dom` - Matchers personnalisés
- ✅ `@vue/test-utils` - Utilities officielles Vue
- ✅ `happy-dom` - Environnement DOM rapide

## 🧪 Tests Unitaires avec Vitest

### Lancer les tests en mode watch

```bash
npm test
```

### Lancer les tests avec l'interface UI

```bash
npm run test:ui
```

### Lancer les tests une seule fois

```bash
npm run test:run
```

### Générer un rapport de couverture

```bash
npm run test:coverage
```

### Structure des tests

Les tests sont organisés par type dans le dossier `tests/` :

```
tests/
├── components/           # Tests des composants Vue
│   ├── Dialog.spec.ts
│   ├── DataTable.spec.ts
│   └── Patients/
│       ├── FormMeasurePatient.spec.ts
│       └── ListPatients.spec.ts
├── composables/          # Tests de la logique métier
│   ├── useMeasurements.spec.ts
│   └── usePatients.spec.ts
├── procedures/           # Tests des appels API
│   └── Patients/
│       ├── measurements.spec.ts
│       └── patients.spec.ts
├── stores/               # Tests des stores Pinia
│   └── storageStore.spec.ts
├── utils/                # Tests des fonctions utilitaires
│   └── measurementFormatter.spec.ts
├── plugins/              # Tests des plugins
│   ├── i18n.spec.ts
│   └── router.spec.ts
└── features/             # Tests d'intégration
    └── Patients/
        └── patient.spec.ts
```

Exemple de test de composant :

```typescript
import { render, screen } from '@testing-library/vue'
import { describe, it, expect } from 'vitest'
import MyComponent from '../../src/components/MyComponent.vue'
import { i18n } from '../../src/plugins/i18n'

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(MyComponent, {
      props: { title: 'Hello' },
      global: { plugins: [i18n] },
    })
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

## 🛠️ Testing Library Vue

Utilisez `@testing-library/vue` pour des tests accessibles et centrés sur l'utilisateur :

### Queries principales

```typescript
import { render, screen, fireEvent } from '@testing-library/vue'

// Trouver des éléments
screen.getByRole('button', { name: /submit/i }) // Par rôle ARIA (recommandé)
screen.getByLabelText('Email') // Par label de formulaire
screen.getByPlaceholderText('Enter email') // Par placeholder
screen.getByText('Welcome') // Par texte visible
screen.getByDisplayValue('john@example.com') // Par valeur affichée
screen.getByAltText('Profile picture') // Par attribut alt
screen.getByTitle('Close') // Par attribut title
screen.getByTestId('custom-element') // Par data-testid (dernier recours)
```

### Interactions utilisateur

```typescript
import { render, screen, fireEvent } from '@testing-library/vue'

it('handles user interaction', async () => {
  render(MyComponent, {
    props: { title: 'Test' },
  })

  // Cliquer sur un bouton
  const button = screen.getByRole('button', { name: /click me/i })
  await fireEvent.click(button)

  // Vérifier le résultat
  expect(screen.getByText('Clicked!')).toBeInTheDocument()
})
```

### Matchers personnalisés (jest-dom)

```typescript
// Visibilité
expect(element).toBeInTheDocument()
expect(element).toBeVisible()
expect(element).not.toBeInTheDocument()

// Contenu
expect(element).toHaveTextContent('Hello')
expect(element).toContainHTML('<span>Hello</span>')

// Attributs
expect(element).toHaveAttribute('href', '/login')
expect(element).toHaveClass('active')

// État du formulaire
expect(input).toBeDisabled()
expect(checkbox).toBeChecked()
expect(input).toHaveValue('test@example.com')
```

## 📝 Configuration

### Vitest

Configuration dans `vite.config.js` avec :

- Environnement : `happy-dom`
- Globals : activés (pas besoin d'importer `describe`, `it`, `expect`)
- Setup file : `vitest.setup.ts` pour la configuration globale

### TypeScript

Les types sont configurés dans `tsconfig.json` avec :

- `vitest/globals` pour les fonctions de test

## 🎯 Bonnes pratiques

1. **Privilégiez les tests unitaires** pour la logique métier
2. **Testez l'accessibilité** avec les queries de Testing Library (`getByRole`, etc.)
3. **Visez une bonne couverture** mais ne vous obsédez pas sur le 100%
4. **Écrivez des tests lisibles** qui documentent le comportement attendu
5. **Utilisez des données de test réalistes** pour des tests plus fiables
6. **Testez les cas limites** : valeurs nulles, tableaux vides, erreurs réseau
7. **Testez la sécurité** : XSS, injection, échappement HTML
8. **Mock les dépendances externes** : API, stores, composables

## 💡 Exemples de Tests

### Test d'un composable avec API mock

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import useMeasurements from '../../src/composables/useMeasurements'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('../../src/procedures/Patients/measurements', () => ({
  getMeasurements: vi.fn(),
  createMeasurement: vi.fn(),
}))

import { getMeasurements, createMeasurement } from '../../src/procedures/Patients/measurements'

describe('useMeasurements', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('should load measurements successfully', async () => {
    const mockData = [{ id: 1, type: 'glucose', value: 110 }]
    ;(getMeasurements as any).mockResolvedValueOnce(mockData)

    const { get, loading } = useMeasurements()

    expect(loading.value).toBe(false)
    const result = await get({ patientId: 1 })

    expect(result).toEqual(mockData)
    expect(getMeasurements).toHaveBeenCalledWith(1)
  })
})
```

### Test d'accessibilité

```typescript
import { render, screen } from '@testing-library/vue'
import Dialog from '../../src/components/Dialog.vue'

describe('Dialog - Accessibility', () => {
  it('should use semantic dialog element', () => {
    const { container } = render(Dialog, {
      props: { id: 'test', title: 'Test Dialog' },
    })

    const dialog = container.querySelector('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog?.tagName).toBe('DIALOG')
  })

  it('should have accessible close button', () => {
    render(Dialog, {
      props: { id: 'test', title: 'Test Dialog' },
    })

    const closeButton = screen.getByRole('button', { hidden: true })
    expect(closeButton).toHaveAttribute('aria-label', 'Fermer le dialogue')
  })
})
```

### Test de sécurité (XSS)

```typescript
describe('Security - XSS Prevention', () => {
  it('should escape HTML in user data', () => {
    const xssData = {
      name: '<script>alert("xss")</script>',
      email: '<img src=x onerror=alert(1)>',
    }

    const { container } = render(UserCard, {
      props: { user: xssData },
    })

    // Vue échappe automatiquement le HTML
    expect(container.querySelector('script')).not.toBeInTheDocument()
    expect(container.textContent).toContain('<script>')
  })
})
```

### Test de validation de formulaire

```typescript
import { render, screen, waitFor } from '@testing-library/vue'
import { userEvent } from '@testing-library/user-event'
import FormMeasurePatient from '../../src/components/Patients/FormMeasurePatient.vue'

describe('FormMeasurePatient - Validation', () => {
  it('should disable submit when form is invalid', async () => {
    const user = userEvent.setup()
    render(FormMeasurePatient, {
      props: { patientId: 1 },
    })

    const valueInput = screen.getByLabelText(/Valeur/i)
    await user.clear(valueInput)
    await user.tab()

    await waitFor(() => {
      const submitButton = screen.getByRole('button', { name: /Enregistrer/i })
      expect(submitButton).toBeDisabled()
    })
  })
})
```

## 🐛 Tests de Cas Limites

### Éléments cachés (dialogs)

```typescript
// Les éléments dans un <dialog> non ouvert ne sont pas accessibles par défaut
// Utiliser { hidden: true } pour y accéder
const button = screen.getByRole('button', { hidden: true })
```

### Tests asynchrones

```typescript
// Toujours utiliser waitFor pour les opérations async
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})

// Utiliser flushPromises pour les mises à jour Vue
import { flushPromises } from '@vue/test-utils'
await flushPromises()
```

### Mock des composables

```typescript
// Mock avant l'import du composable
vi.mock('../../src/composables/useToastable', () => ({
  useToastable: vi.fn(() => ({
    show: vi.fn(),
  })),
}))

import { useToastable } from '../../src/composables/useToastable'
```

## 📚 Ressources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Testing Library Vue](https://testing-library.com/docs/vue-testing-library/intro)
- [Vue Test Utils](https://test-utils.vuejs.org/)
- [Guide des queries Testing Library](https://testing-library.com/docs/queries/about)
