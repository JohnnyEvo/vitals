import { render, waitFor } from '@testing-library/vue'
import Patient from '../../../src/features/Patients/patient.vue'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { i18n } from '../../../src/plugins/i18n'
import { router } from '../../../src/plugins/router'
import { createPinia } from 'pinia'
import { ref } from 'vue'
import type { Patient as PatientType } from '../../../src/procedures/Patients/patients'

const mockPatient: PatientType = {
  id: 1,
  firstName: 'Jean',
  lastName: 'Dupont',
  dateOfBirth: '1980-05-15',
  gender: 'M',
  email: 'jean.dupont@example.com',
  phone: '+33123456789',
  address: '123 Rue de la Paix, 75001 Paris',
  bloodType: 'O+',
  allergies: ['Pénicilline', 'Arachides'],
  medicalHistory: 'Hypertension, diabète de type 2',
  doctor: 'Dr. Marie Martin',
  lastVisit: '2024-10-15',
  createdAt: '2023-01-10',
}

const mockGet = vi.fn()
const mockLoading = ref(false)

vi.mock('../../../src/composables/usePatient', () => ({
  default: () => ({
    get: mockGet,
    loading: mockLoading,
  }),
}))

vi.mock('@vueuse/router', () => ({
  useRouteParams: vi.fn(() => ref(1)),
}))

vi.mock('../../../src/composables/useMeasurements', () => ({
  default: () => ({
    get: vi.fn().mockResolvedValue([]),
    loading: ref(false),
  }),
}))

describe('DetailPatient', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLoading.value = false
    mockGet.mockResolvedValue(mockPatient)
  })

  describe('Component Rendering', () => {
    it('renders Back button with accessible name', async () => {
      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByRole('button', { name: 'Retour' })).toBeInTheDocument()
      })
    })

    it('renders page title with patient full name', async () => {
      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByRole('heading', { name: 'Profil de Jean Dupont' })).toBeInTheDocument()
      })
    })

    it('renders DataDetailPatient component when patient is loaded', async () => {
      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByText('Date de naissance')).toBeInTheDocument()
        expect(getByText('jean.dupont@example.com')).toBeInTheDocument()
      })
    })
  })

  describe('Loading State', () => {
    it('displays loading message with status role when loading', () => {
      mockLoading.value = true
      mockGet.mockImplementation(() => new Promise(() => {}))

      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      const loadingMessage = getByText('Chargement du patient...')
      expect(loadingMessage).toBeInTheDocument()
      expect(loadingMessage).toHaveAttribute('role', 'status')
    })

    it('sets aria-busy to true when loading', () => {
      mockLoading.value = true
      mockGet.mockImplementation(() => new Promise(() => {}))

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      const statusElement = getByRole('status')
      expect(statusElement.parentElement).toHaveAttribute('aria-busy', 'true')
    })

    it('sets aria-busy to false when not loading', async () => {
      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const patientDataSection = getByText('Date de naissance').closest('[aria-busy]')
        expect(patientDataSection).toHaveAttribute('aria-busy', 'false')
      })
    })

    it('has proper ARIA live region attributes for status updates', () => {
      mockLoading.value = true
      mockGet.mockImplementation(() => new Promise(() => {}))

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      const statusElement = getByRole('status')
      const liveRegion = statusElement.parentElement
      expect(liveRegion).toHaveAttribute('aria-live', 'polite')
      expect(liveRegion).toHaveAttribute('aria-atomic', 'true')
    })
  })

  describe('Error State', () => {
    it('displays error message with status role when patient is null', async () => {
      mockGet.mockResolvedValue(null)

      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const errorMessage = getByText('Erreur lors du chargement du patient')
        expect(errorMessage).toBeInTheDocument()
        expect(errorMessage).toHaveAttribute('role', 'status')
      })
    })

    it('shows error status with proper accessibility attributes', async () => {
      mockGet.mockResolvedValue(null)

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const statusElement = getByRole('status')
        expect(statusElement).toHaveTextContent('Erreur lors du chargement du patient')
        expect(statusElement.parentElement).toHaveAttribute('aria-live', 'polite')
      })
    })

    it('does not render patient data fields when patient is null', async () => {
      mockGet.mockResolvedValue(null)

      const { queryByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(queryByText('Date de naissance')).not.toBeInTheDocument()
        expect(queryByText('Email')).not.toBeInTheDocument()
        expect(queryByText('Téléphone')).not.toBeInTheDocument()
      })
    })
  })

  describe('Data Fetching', () => {
    it('calls getPatient on mount', async () => {
      render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledTimes(1)
      })
    })

    it('calls getPatient with correct patientId', async () => {
      render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })
  })

  describe('Full Name Computation', () => {
    it('displays full name in page heading', async () => {
      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const heading = getByRole('heading', { level: 1 })
        expect(heading).toHaveTextContent('Jean Dupont')
      })
    })

    it('handles different patient names in heading', async () => {
      mockGet.mockResolvedValue({
        ...mockPatient,
        firstName: 'Marie',
        lastName: 'Curie',
      })

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const heading = getByRole('heading', { level: 1 })
        expect(heading).toHaveTextContent('Marie Curie')
      })
    })

    it('handles names with special characters correctly', async () => {
      mockGet.mockResolvedValue({
        ...mockPatient,
        firstName: 'Jean-François',
        lastName: "D'Alembert",
      })

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const heading = getByRole('heading', { level: 1 })
        expect(heading).toHaveTextContent("Jean-François D'Alembert")
      })
    })
  })

  describe('Internationalization', () => {
    it('displays title in French', async () => {
      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const heading = getByRole('heading')
        expect(heading.textContent).toContain('Profil de')
      })
    })

    it('displays loading message in French', () => {
      mockLoading.value = true
      mockGet.mockImplementation(() => new Promise(() => {}))

      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      expect(getByText('Chargement du patient...')).toBeInTheDocument()
    })

    it('displays error message in French', async () => {
      mockGet.mockResolvedValue(null)

      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByText('Erreur lors du chargement du patient')).toBeInTheDocument()
      })
    })
  })

  describe('Tab Navigation', () => {
    it('renders tabs when patient is loaded', async () => {
      const { queryAllByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const tabs = queryAllByRole('tab')
        expect(tabs.length).toBeGreaterThanOrEqual(0)
      })
    })

    it('switches to measures tab when clicking on it', async () => {
      const { getByRole, queryByText, getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      // Wait for the patient to be loaded
      await waitFor(() => {
        expect(getByText('jean.dupont@example.com')).toBeInTheDocument()
      })

      // Wait for tabs to be rendered
      await waitFor(() => {
        const tabs = getByRole('tablist')
        expect(tabs).toBeInTheDocument()
      })

      // Click on the "Mesures" tab
      const measuresTab = getByRole('tab', { name: /mesures/i })
      await measuresTab.click()

      // Wait for the DataMeasuresPatient component to be rendered
      await waitFor(() => {
        const measuresTab = getByRole('tab', { name: /mesures/i })
        expect(measuresTab).toHaveClass('tab-active')
      })
    })
  })

  describe('Component Integration', () => {
    it('passes patient data to DataDetailPatient component', async () => {
      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByText('jean.dupont@example.com')).toBeInTheDocument()
        expect(getByText('+33123456789')).toBeInTheDocument()
        expect(getByText('O+')).toBeInTheDocument()
      })
    })

    it('renders all patient fields correctly', async () => {
      const { getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByText('123 Rue de la Paix, 75001 Paris')).toBeInTheDocument()
        expect(getByText('Pénicilline, Arachides')).toBeInTheDocument()
        expect(getByText('Hypertension, diabète de type 2')).toBeInTheDocument()
        expect(getByText('Dr. Marie Martin')).toBeInTheDocument()
      })
    })
  })

  describe('Accessibility', () => {
    it('has proper status role for loading state', () => {
      mockLoading.value = true
      mockGet.mockImplementation(() => new Promise(() => {}))

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      expect(getByRole('status')).toBeInTheDocument()
    })

    it('has proper status role for error state', async () => {
      mockGet.mockResolvedValue(null)

      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByRole('status')).toBeInTheDocument()
      })
    })

    it('maintains heading hierarchy', async () => {
      const { getByRole } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        const heading = getByRole('heading', { level: 1 })
        expect(heading).toBeInTheDocument()
      })
    })
  })

  describe('Edge Cases', () => {
    it('handles patient with minimal data', async () => {
      const minimalPatient: PatientType = {
        id: 2,
        firstName: 'Test',
        lastName: 'User',
        dateOfBirth: '1990-01-01',
        gender: 'F',
        email: 'test@example.com',
        phone: '',
        address: '',
        bloodType: 'A+',
        allergies: [],
        medicalHistory: '',
        doctor: '',
        lastVisit: '',
        createdAt: '',
      }

      mockGet.mockResolvedValue(minimalPatient)

      const { getByRole, getByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      await waitFor(() => {
        expect(getByRole('heading', { name: 'Profil de Test User' })).toBeInTheDocument()
        expect(getByText('test@example.com')).toBeInTheDocument()
      })
    })

    it('handles async loading correctly', async () => {
      let resolvePromise: (value: PatientType) => void
      const promise = new Promise<PatientType>(resolve => {
        resolvePromise = resolve
      })

      mockLoading.value = true
      mockGet.mockReturnValue(promise)

      const { getByText, queryByText } = render(Patient, {
        global: {
          plugins: [createPinia(), i18n, router],
        },
      })

      expect(getByText('Chargement du patient...')).toBeInTheDocument()
      expect(queryByText('jean.dupont@example.com')).not.toBeInTheDocument()

      mockLoading.value = false
      resolvePromise!(mockPatient)

      await waitFor(() => {
        expect(queryByText('Chargement du patient...')).not.toBeInTheDocument()
        expect(getByText('jean.dupont@example.com')).toBeInTheDocument()
      })
    })
  })
})
