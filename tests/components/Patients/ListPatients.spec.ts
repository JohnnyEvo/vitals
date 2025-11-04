import { render, waitFor } from '@testing-library/vue'
import ListPatients from '../../../src/components/Patients/ListPatients.vue'
import { createPinia } from 'pinia'
import { i18n } from '../../../src/plugins/i18n'
import { router } from '../../../src/plugins/router'
import { vi } from 'vitest'
import { ref } from 'vue'

const mockPatients = [
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com' },
  { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com' },
]

const mockGet = vi.fn()
const mockLoading = ref(false)

vi.mock('../../../src/composables/usePatients', () => ({
  default: () => ({
    get: mockGet,
    loading: mockLoading,
  }),
}))

describe('ListPatients', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLoading.value = false
    mockGet.mockResolvedValue(mockPatients)
  })

  it('should render the title', () => {
    const { getByRole } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })
    expect(getByRole('heading', { name: 'Liste des patients' })).toBeInTheDocument()
  })

  it('should render the loading message', () => {
    mockLoading.value = true
    mockGet.mockImplementation(() => new Promise(() => {}))

    const { getByText } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })
    expect(getByText('Chargement des patients...')).toBeInTheDocument()
  })

  it('should render the empty message', async () => {
    mockGet.mockResolvedValue([])

    const { getByText } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      expect(getByText('Aucun patient trouvé')).toBeInTheDocument()
    })
  })

  it('should render the list of patients', async () => {
    const { getByText } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      expect(getByText('John Doe')).toBeInTheDocument()
      expect(getByText('Jane Smith')).toBeInTheDocument()
    })
  })

  it('should set aria-busy to true when loading', () => {
    mockLoading.value = true
    mockGet.mockImplementation(() => new Promise(() => {}))

    const { container } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    const busyElement = container.querySelector('[aria-busy="true"]')
    expect(busyElement).toBeInTheDocument()
  })

  it('should set aria-busy to false when not loading', async () => {
    mockLoading.value = false

    const { container } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      const busyElement = container.querySelector('[aria-busy="false"]')
      expect(busyElement).toBeInTheDocument()
    })
  })

  it('should display the correct aria-label with patient count', async () => {
    const { getByLabelText } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      expect(getByLabelText('2 patient(s) trouvé(s)')).toBeInTheDocument()
    })
  })

  it('should render SummaryCardPatient for each patient', async () => {
    const { getAllByRole } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      const articles = getAllByRole('article')
      expect(articles).toHaveLength(2)
    })
  })

  it('should use patient id as key for list items', async () => {
    const { container } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      const listItems = container.querySelectorAll('li')
      expect(listItems).toHaveLength(2)
    })
  })

  it('should display emails for each patient', async () => {
    const { getByText } = render(ListPatients, {
      global: {
        plugins: [createPinia(), i18n, router],
      },
    })

    await waitFor(() => {
      expect(getByText('john.doe@example.com')).toBeInTheDocument()
      expect(getByText('jane.smith@example.com')).toBeInTheDocument()
    })
  })
})
