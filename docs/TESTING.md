# Guide de Test - Vitals

Ce projet utilise **Vitest** et **Testing Library** pour les tests.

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

### Structure des tests unitaires
Les tests unitaires sont dans `tests/components/` avec l'extension `.spec.ts`

Exemple :
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyComponent from '../MyComponent.vue'

describe('MyComponent', () => {
  it('renders correctly', () => {
    const wrapper = mount(MyComponent, {
      props: { title: 'Hello' }
    })
    expect(wrapper.text()).toContain('Hello')
  })
})
```

## 🛠️ Testing Library Vue

Utilisez `@testing-library/vue` pour des tests accessibles et centrés sur l'utilisateur :

### Queries principales

```typescript
import { render, screen, fireEvent } from '@testing-library/vue'

// Trouver des éléments
screen.getByRole('button', { name: /submit/i })  // Par rôle ARIA (recommandé)
screen.getByLabelText('Email')                    // Par label de formulaire
screen.getByPlaceholderText('Enter email')        // Par placeholder
screen.getByText('Welcome')                       // Par texte visible
screen.getByDisplayValue('john@example.com')      // Par valeur affichée
screen.getByAltText('Profile picture')            // Par attribut alt
screen.getByTitle('Close')                        // Par attribut title
screen.getByTestId('custom-element')              // Par data-testid (dernier recours)
```

### Interactions utilisateur

```typescript
import { render, screen, fireEvent } from '@testing-library/vue'

it('handles user interaction', async () => {
  render(MyComponent, {
    props: { title: 'Test' }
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

## 📚 Ressources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Testing Library Vue](https://testing-library.com/docs/vue-testing-library/intro)
- [Vue Test Utils](https://test-utils.vuejs.org/)
- [Guide des queries Testing Library](https://testing-library.com/docs/queries/about)

