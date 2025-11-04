import { render } from '@testing-library/vue'
import DefinitionList, { type DataItem } from '../../src/components/DefinitionList.vue'
import { describe, it, expect } from 'vitest'
import { i18n } from '../../src/plugins/i18n'

describe('DefinitionList', () => {
  const mockData: DataItem[] = [
    { label: 'Nom', value: 'Jean Dupont' },
    { label: 'Email', value: 'jean@exemple.fr' },
    { label: 'Téléphone', value: '+33123456789' },
  ]

  describe('Accessibility', () => {
    it('uses semantic HTML with definition list role', () => {
      const { container } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      const definitionList = container.querySelector('dl')
      expect(definitionList).toBeInTheDocument()
    })

    it('properly structures definition terms and descriptions', () => {
      const { container } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      const dtElements = container.querySelectorAll('dt')
      const ddElements = container.querySelectorAll('dd')

      expect(dtElements).toHaveLength(mockData.length)
      expect(ddElements).toHaveLength(mockData.length)

      dtElements.forEach((dt, index) => {
        const dd = ddElements[index]
        expect(dt.parentElement).toBe(dd.parentElement)
      })
    })

    it('displays empty state with status role for screen readers', () => {
      const { getByRole, queryByRole } = render(DefinitionList, {
        props: { data: [] },
        global: { plugins: [i18n] },
      })

      expect(queryByRole('list')).not.toBeInTheDocument()

      const statusMessage = getByRole('status')
      expect(statusMessage).toBeInTheDocument()
      expect(statusMessage).toHaveTextContent('Aucune donnée disponible')
    })

    it('maintains proper document outline with semantic elements', () => {
      const { container } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      const dl = container.querySelector('dl')
      expect(dl?.tagName).toBe('DL')

      const terms = container.querySelectorAll('dt')
      terms.forEach(term => {
        expect(term.tagName).toBe('DT')
      })

      const descriptions = container.querySelectorAll('dd')
      descriptions.forEach(desc => {
        expect(desc.tagName).toBe('DD')
      })
    })
  })

  describe('Content Rendering', () => {
    it('displays all labels and values', () => {
      const { getByText } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      mockData.forEach(item => {
        expect(getByText(item.label)).toBeInTheDocument()
        expect(getByText(item.value)).toBeInTheDocument()
      })
    })

    it('renders labels with distinct visual styling for differentiation', () => {
      const { container } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      const terms = container.querySelectorAll('dt')
      terms.forEach(term => {
        expect(term).toHaveClass('text-xs', 'uppercase', 'font-semibold')
      })
    })

    it('properly escapes HTML in content to prevent XSS', () => {
      const xssData: DataItem[] = [
        { label: 'Test <script>alert("xss")</script>', value: '<img src=x onerror=alert(1)>' },
      ]

      const { container } = render(DefinitionList, {
        props: { data: xssData },
        global: { plugins: [i18n] },
      })

      expect(container.querySelector('script')).not.toBeInTheDocument()
      expect(container.querySelector('img')).not.toBeInTheDocument()

      expect(container.textContent).toContain('<script>')
      expect(container.textContent).toContain('<img')
    })

    it('handles special characters correctly', () => {
      const specialData: DataItem[] = [
        { label: 'Symboles & "Quotes"', value: "L'apostrophe & <chevrons>" },
      ]

      const { getByText } = render(DefinitionList, {
        props: { data: specialData },
        global: { plugins: [i18n] },
      })

      expect(getByText('Symboles & "Quotes"')).toBeInTheDocument()
      expect(getByText("L'apostrophe & <chevrons>")).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('handles empty data gracefully', () => {
      const { getByRole } = render(DefinitionList, {
        props: { data: [] },
        global: { plugins: [i18n] },
      })

      const statusMessage = getByRole('status')
      expect(statusMessage).toHaveTextContent('Aucune donnée disponible')
    })

    it('renders single item correctly', () => {
      const singleItemData: DataItem[] = [{ label: 'Unique', value: 'Valeur' }]

      const { getByText, container } = render(DefinitionList, {
        props: { data: singleItemData },
        global: { plugins: [i18n] },
      })

      expect(getByText('Unique')).toBeInTheDocument()
      expect(getByText('Valeur')).toBeInTheDocument()

      const dtElements = container.querySelectorAll('dt')
      expect(dtElements).toHaveLength(1)
    })

    it('handles very long content without breaking layout', () => {
      const longData: DataItem[] = [
        {
          label: 'Titre très long avec beaucoup de texte qui pourrait causer des problèmes',
          value:
            "Une valeur extrêmement longue avec du texte qui continue sur plusieurs lignes et qui pourrait potentiellement casser la mise en page si elle n'est pas gérée correctement avec du CSS approprié",
        },
      ]

      const { container } = render(DefinitionList, {
        props: { data: longData },
        global: { plugins: [i18n] },
      })

      expect(container.textContent).toContain('Titre très long')
      expect(container.textContent).toContain('Une valeur extrêmement longue')
    })

    it('handles empty string values', () => {
      const emptyValueData: DataItem[] = [
        { label: 'Avec valeur', value: 'Contenu' },
        { label: 'Vide', value: '' },
      ]

      const { getByText, container } = render(DefinitionList, {
        props: { data: emptyValueData },
        global: { plugins: [i18n] },
      })

      expect(getByText('Avec valeur')).toBeInTheDocument()
      expect(getByText('Vide')).toBeInTheDocument()

      const ddElements = container.querySelectorAll('dd')
      expect(ddElements).toHaveLength(2)
    })

    it('renders multiple items maintaining order', () => {
      const { container } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      const dtElements = Array.from(container.querySelectorAll('dt'))
      const labels = dtElements.map(dt => dt.textContent)

      expect(labels).toEqual(['Nom', 'Email', 'Téléphone'])
    })
  })

  describe('User Experience', () => {
    it('provides visual hierarchy between labels and values', () => {
      const { container } = render(DefinitionList, {
        props: { data: mockData },
        global: { plugins: [i18n] },
      })

      const dt = container.querySelector('dt')
      const dd = container.querySelector('dd')

      expect(dt).toHaveClass('text-xs')
      expect(dd).toHaveClass('text-lg')

      expect(dt).toHaveClass('opacity-60')
    })
  })
})
