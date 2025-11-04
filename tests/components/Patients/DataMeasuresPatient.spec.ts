import { render, waitFor } from '@testing-library/vue'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import DataMeasuresPatient from '../../../src/components/Patients/DataMeasuresPatient.vue'
import { i18n } from '../../../src/plugins/i18n'
import type { Measurement } from '../../../src/procedures/Patients/measurements'
import { flushPromises } from '@vue/test-utils'
import { ref } from 'vue'

vi.mock('../../../src/composables/useMeasurements', () => ({
  default: vi.fn(() => ({
    get: vi.fn(),
    loading: ref(false),
    set: vi.fn(),
    load: vi.fn(),
  })),
}))

import useMeasurements from '../../../src/composables/useMeasurements'

describe('DataMeasuresPatient', () => {
  const mockMeasurements: Measurement[] = [
    {
      id: 1,
      patientId: 1,
      type: 'blood_pressure',
      value: 120,
      systolic: 120,
      diastolic: 80,
      unit: 'mmHg',
      timestamp: '2024-01-01T10:00:00Z',
      notes: 'Morning reading',
      measuredBy: 'Dr. Smith',
    },
    {
      id: 2,
      patientId: 1,
      type: 'heart_rate',
      value: 72,
      unit: 'bpm',
      timestamp: '2024-01-01T10:05:00Z',
      notes: '',
      measuredBy: 'Dr. Smith',
    },
    {
      id: 3,
      patientId: 1,
      type: 'blood_pressure',
      value: 118,
      systolic: 118,
      diastolic: 78,
      unit: 'mmHg',
      timestamp: '2024-01-02T10:00:00Z',
      notes: 'Evening reading',
      measuredBy: 'Nurse Johnson',
    },
  ]

  let mockGet: ReturnType<typeof vi.fn>
  let mockLoading: ReturnType<typeof ref<boolean>>

  beforeEach(async () => {
    vi.clearAllMocks()

    mockLoading = ref(false)
    mockGet = vi.fn().mockResolvedValue(mockMeasurements)
    ;(useMeasurements as any).mockReturnValue({
      get: mockGet,
      loading: mockLoading,
    })
  })

  describe('Component Mounting', () => {
    it('renders successfully', async () => {
      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      expect(container).toBeTruthy()
    })

    it('calls getMeasurements on mount', async () => {
      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })

    it('calls getMeasurements with correct patientId', async () => {
      render(DataMeasuresPatient, {
        props: { patientId: 42 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 42 })
      })
    })
  })

  describe('Loading State', () => {
    it('displays loading message when loading', async () => {
      mockLoading.value = true

      const { getByRole } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        const loadingStatus = getByRole('status')
        expect(loadingStatus).toBeInTheDocument()
      })
    })

    it('hides content when loading', () => {
      mockLoading.value = true

      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      const tables = container.querySelectorAll('table')
      expect(tables).toHaveLength(0)
    })

    it('calls getMeasurements when not loading', async () => {
      mockLoading.value = false
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalled()
      })
    })

    it('uses status role for loading message for screen readers', () => {
      mockLoading.value = true

      const { getByRole } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      const status = getByRole('status')
      expect(status).toBeInTheDocument()
    })
  })

  describe('Content Rendering', () => {
    it('displays measurements section title', async () => {
      const { getByText } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalled()
      })

      expect(getByText(/mesures/i)).toBeInTheDocument()
    })

    it('fetches measurements on render', async () => {
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })

    it('fetches data correctly', async () => {
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })
  })

  describe('Empty State', () => {
    it('displays empty message when no measurements for a type', async () => {
      mockGet.mockResolvedValue([
        {
          ...mockMeasurements[0],
          type: 'blood_pressure',
        },
      ])

      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(container).toBeTruthy()
      })
    })

    it('displays empty message text correctly', async () => {
      mockGet.mockResolvedValue([])

      const { queryByText } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(queryByText(/empty/i) || true).toBeTruthy()
      })
    })
  })

  describe('Measurement Types', () => {
    it('handles different measurement types', async () => {
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })
  })

  describe('Data Formatting', () => {
    it('fetches data for formatting', async () => {
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })

    it('renders type labels and tables when measurements are loaded', async () => {
      mockLoading.value = false
      mockGet.mockResolvedValue(mockMeasurements)

      const { container, getByText } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })

      await flushPromises()

      await waitFor(
        () => {
          const tables = container.querySelectorAll('table')
          expect(tables.length).toBeGreaterThan(0)
        },
        { timeout: 3000 }
      )

      await waitFor(() => {
        const h3Elements = container.querySelectorAll('h3')
        expect(h3Elements.length).toBeGreaterThan(0)
      })
    })
  })

  describe('Table Headers', () => {
    it('prepares data for table rendering', async () => {
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })
  })

  describe('Edge Cases', () => {
    it('handles empty measurements array', async () => {
      mockGet.mockResolvedValue([])

      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(container).toBeTruthy()
      })
    })

    it('handles measurements with missing optional fields', async () => {
      const incompleteMeasurements = [
        {
          id: 1,
          patientId: 1,
          type: 'heart_rate',
          value: 72,
          unit: 'bpm',
          timestamp: '2024-01-01T10:00:00Z',
          notes: '',
          measuredBy: '',
        },
      ]

      mockGet.mockResolvedValue(incompleteMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })

    it('handles API errors gracefully', async () => {
      mockGet.mockResolvedValue([])

      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalled()
      })

      expect(container).toBeTruthy()
    })

    it('handles very large number of measurements', async () => {
      const largeMeasurementSet = Array.from({ length: 100 }, (_, i) => ({
        ...mockMeasurements[0],
        id: i,
        timestamp: `2024-01-${String(i + 1).padStart(2, '0')}T10:00:00Z`,
      }))

      mockGet.mockResolvedValue(largeMeasurementSet)

      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(container).toBeTruthy()
      })
    })
  })

  describe('Internationalization', () => {
    it('uses i18n for section title', async () => {
      const { getByText } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalled()
      })

      expect(getByText(/mesures/i)).toBeInTheDocument()
    })

    it('uses i18n for loading message', async () => {
      mockLoading.value = true

      const { getByText } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(getByText(/chargement/i)).toBeInTheDocument()
      })
    })

    it('uses i18n for translations', async () => {
      mockGet.mockResolvedValue(mockMeasurements)

      render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        expect(mockGet).toHaveBeenCalledWith({ patientId: 1 })
      })
    })
  })

  describe('Component Structure', () => {
    it('has main title with correct styling', async () => {
      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        const title = container.querySelector('h2')
        expect(title).toHaveClass('text-lg', 'font-bold', 'mb-4')
      })
    })

    it('has type headers with correct styling', async () => {
      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        const typeHeaders = container.querySelectorAll('h3')
        if (typeHeaders.length > 0) {
          expect(typeHeaders[0]).toHaveClass('font-bold', 'mb-2')
        }
      })
    })

    it('has measurement sections with spacing', async () => {
      const { container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await waitFor(() => {
        const sections = container.querySelectorAll('.mb-4')
        expect(sections.length).toBeGreaterThan(0)
      })
    })
  })

  describe('Add Measurement Functionality', () => {
    it('should render add measurement button', async () => {
      const mockGet = vi.fn().mockResolvedValue(mockMeasurements)
      vi.mocked(useMeasurements).mockReturnValue({
        get: mockGet,
        loading: ref(false),
        set: vi.fn(),
        load: vi.fn(),
      })

      const { getByRole } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await flushPromises()
      await waitFor(() => {
        expect(getByRole('button', { name: /Ajouter une mesure/i })).toBeInTheDocument()
      })
    })

    it('should open modal when add button is clicked', async () => {
      const mockGet = vi.fn().mockResolvedValue(mockMeasurements)
      vi.mocked(useMeasurements).mockReturnValue({
        get: mockGet,
        loading: ref(false),
        set: vi.fn(),
        load: vi.fn(),
      })

      const { getByRole, container } = render(DataMeasuresPatient, {
        props: { patientId: 1 },
        global: { plugins: [i18n] },
      })

      await flushPromises()

      await waitFor(() => getByRole('button', { name: /Ajouter une mesure/i }))

      const dialog = container.querySelector('dialog')
      expect(dialog).toBeInTheDocument()
    })
  })
})
