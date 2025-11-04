import { render } from '@testing-library/vue'
import { describe, it, expect } from 'vitest'
import SummaryCardPatient from '../../../src/components/Patients/SummaryCardPatient.vue'
import { i18n } from '../../../src/plugins/i18n'
import { createRouter, createMemoryHistory } from 'vue-router'
import type { Patient } from '../../../src/procedures/Patients/patients'

describe('SummaryCardPatient', () => {
  const mockPatient: Patient = {
    id: 1,
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '0123456789',
    dateOfBirth: '1990-01-01',
    gender: 'M',
    address: '123 Rue de Paris, 75001 Paris',
    bloodType: 'O+',
    allergies: [],
    medicalHistory: '',
    doctor: 'Dr. Martin',
    lastVisit: '2024-01-01',
    createdAt: '2023-01-01',
  }

  const createRouterForTest = () => {
    return createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/patients/:id',
          name: 'patient-detail',
          component: { template: '<div>Patient Detail</div>' },
        },
      ],
    })
  }

  describe('Accessibility', () => {
    it('uses semantic HTML article element', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const article = container.querySelector('article')
      expect(article).toBeInTheDocument()
      expect(article?.tagName).toBe('ARTICLE')
    })

    it('uses semantic header element', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
    })

    it('has accessible link with aria-label', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toHaveAttribute('aria-label')
    })

    it('aria-label includes patient name', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      const ariaLabel = link.getAttribute('aria-label')
      expect(ariaLabel).toContain('Jean')
      expect(ariaLabel).toContain('Dupont')
    })
  })

  describe('Content Rendering', () => {
    it('displays patient first name', async () => {
      const router = createRouterForTest()
      const { getByText } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(getByText(/Jean/)).toBeInTheDocument()
    })

    it('displays patient last name', async () => {
      const router = createRouterForTest()
      const { getByText } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(getByText(/Dupont/)).toBeInTheDocument()
    })

    it('displays full name in title', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const title = container.querySelector('.card-title')
      expect(title?.textContent).toContain('Jean Dupont')
    })

    it('displays patient email', async () => {
      const router = createRouterForTest()
      const { getByText } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(getByText('jean.dupont@example.com')).toBeInTheDocument()
    })

    it('renders view button', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toBeInTheDocument()
    })
  })

  describe('Navigation', () => {
    it('links to patient detail page with correct id', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toHaveAttribute('href', '/patients/1')
    })

    it('generates correct route for different patient IDs', async () => {
      const router = createRouterForTest()
      const differentPatient = { ...mockPatient, id: 42 }

      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: differentPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toHaveAttribute('href', '/patients/42')
    })
  })

  describe('Styling', () => {
    it('applies card styling classes', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const article = container.querySelector('article')
      expect(article).toHaveClass('card', 'card-sm', 'shadow-sm', 'card-border')
    })

    it('applies card-body class to body section', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const cardBody = container.querySelector('.card-body')
      expect(cardBody).toBeInTheDocument()
    })

    it('applies card-title class to title', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const title = container.querySelector('.card-title')
      expect(title).toBeInTheDocument()
    })

    it('applies card-actions class to actions section', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const actions = container.querySelector('.card-actions')
      expect(actions).toBeInTheDocument()
      expect(actions).toHaveClass('justify-end')
    })

    it('applies button styling to link', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toHaveClass('btn', 'btn-primary')
    })
  })

  describe('Edge Cases', () => {
    it('handles patient with long names', async () => {
      const router = createRouterForTest()
      const longNamePatient = {
        ...mockPatient,
        firstName: 'Jean-Baptiste-François-Alexandre',
        lastName: 'Dupont-Moreau-Lefebvre',
      }

      const { getByText } = render(SummaryCardPatient, {
        props: { patient: longNamePatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(getByText(/Jean-Baptiste-François-Alexandre/)).toBeInTheDocument()
      expect(getByText(/Dupont-Moreau-Lefebvre/)).toBeInTheDocument()
    })

    it('handles patient with long email', async () => {
      const router = createRouterForTest()
      const longEmailPatient = {
        ...mockPatient,
        email: 'jean.baptiste.francois.dupont.moreau@very-long-company-domain-name.example.com',
      }

      const { getByText } = render(SummaryCardPatient, {
        props: { patient: longEmailPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(
        getByText('jean.baptiste.francois.dupont.moreau@very-long-company-domain-name.example.com')
      ).toBeInTheDocument()
    })

    it('handles special characters in name', async () => {
      const router = createRouterForTest()
      const specialCharPatient = {
        ...mockPatient,
        firstName: "Jean-François",
        lastName: "O'Connor-Müller",
      }

      const { getByText } = render(SummaryCardPatient, {
        props: { patient: specialCharPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(getByText(/Jean-François/)).toBeInTheDocument()
      expect(getByText(/O'Connor-Müller/)).toBeInTheDocument()
    })

    it('handles patient with ID 0', async () => {
      const router = createRouterForTest()
      const zeroIdPatient = { ...mockPatient, id: 0 }

      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: zeroIdPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toHaveAttribute('href', '/patients/0')
    })

    it('handles patient with very large ID', async () => {
      const router = createRouterForTest()
      const largeIdPatient = { ...mockPatient, id: 999999999 }

      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: largeIdPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link).toHaveAttribute('href', '/patients/999999999')
    })

    it('properly escapes HTML in patient data', async () => {
      const router = createRouterForTest()
      const xssPatient = {
        ...mockPatient,
        firstName: '<script>alert("xss")</script>',
        lastName: '<img src=x onerror=alert(1)>',
        email: '<b>test@example.com</b>',
      }

      const { container } = render(SummaryCardPatient, {
        props: { patient: xssPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      expect(container.querySelector('script')).not.toBeInTheDocument()
      expect(container.querySelector('img')).not.toBeInTheDocument()
      expect(container.textContent).toContain('<script>')
      expect(container.textContent).toContain('<img')
    })
  })

  describe('Internationalization', () => {
    it('uses i18n for button text', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      expect(link.textContent).toBeTruthy()
    })

    it('uses i18n for aria-label', async () => {
      const router = createRouterForTest()
      const { getByRole } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const link = getByRole('link')
      const ariaLabel = link.getAttribute('aria-label')
      expect(ariaLabel).toBeTruthy()
    })
  })

  describe('Component Structure', () => {
    it('maintains proper element hierarchy', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const article = container.querySelector('article')
      const cardBody = article?.querySelector('.card-body')
      const header = cardBody?.querySelector('header')
      const title = header?.querySelector('.card-title')

      expect(article).toBeTruthy()
      expect(cardBody).toBeTruthy()
      expect(header).toBeTruthy()
      expect(title).toBeTruthy()
    })

    it('has actions section in correct position', async () => {
      const router = createRouterForTest()
      const { container } = render(SummaryCardPatient, {
        props: { patient: mockPatient },
        global: {
          plugins: [i18n, router],
        },
      })

      const cardBody = container.querySelector('.card-body')
      const actions = cardBody?.querySelector('.card-actions')
      const link = actions?.querySelector('a')

      expect(actions).toBeTruthy()
      expect(link).toBeTruthy()
    })
  })
})

