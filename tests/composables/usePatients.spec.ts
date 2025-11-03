import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { setActivePinia, createPinia } from 'pinia'
import usePatients from '../../src/composables/usePatients'
import type { Patient } from '../../src/procedures/Patients/patients'

// Mock des dépendances
vi.mock('../../src/procedures/Patients/patients', () => ({
  default: vi.fn(),
}))

vi.mock('../../src/composables/useToastable', () => ({
  useToastable: vi.fn(() => ({
    show: vi.fn(),
  })),
}))

vi.mock('vue-i18n', () => ({
  useI18n: vi.fn(() => ({
    t: vi.fn((key: string) => key),
  })),
}))

import getPatientsProcedure from '../../src/procedures/Patients/patients'
import { useToastable } from '../../src/composables/useToastable'
import { useI18n } from 'vue-i18n'

describe('usePatients', () => {
  const mockPatients: Patient[] = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: '1990-01-01',
      gender: 'M',
      email: 'john.doe@example.com',
      phone: '123-456-7890',
      address: '123 Main St',
      bloodType: 'O+',
      allergies: ['peanuts'],
      medicalHistory: 'None',
      doctor: 'Dr. Smith',
      lastVisit: '2024-01-01',
      createdAt: '2023-01-01',
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1985-05-15',
      gender: 'F',
      email: 'jane.smith@example.com',
      phone: '098-765-4321',
      address: '456 Oak Ave',
      bloodType: 'A+',
      allergies: [],
      medicalHistory: 'Diabetes',
      doctor: 'Dr. Johnson',
      lastVisit: '2024-02-15',
      createdAt: '2023-02-01',
    },
  ]

  let mockShowToast: ReturnType<typeof vi.fn>
  let mockT: ReturnType<typeof vi.fn>

  beforeEach(async () => {
    localStorage.clear()

    setActivePinia(createPinia())

    vi.clearAllMocks()

    mockShowToast = vi.fn()
    mockT = vi.fn((key: string) => key)
    ;(useToastable as any).mockReturnValue({
      show: mockShowToast,
    })
    ;(useI18n as any).mockReturnValue({
      t: mockT,
    })
    ;(getPatientsProcedure as any).mockResolvedValue(mockPatients)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('get', () => {
    it('should return patients from cache if available', async () => {
      const { get } = usePatients()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      storageStore.setData('patients', mockPatients)

      const patients = await get()

      expect(patients).toEqual(mockPatients)
      expect(getPatientsProcedure).not.toHaveBeenCalled()
    })

    it('should load patients if not in cache', async () => {
      const { get, loading } = usePatients()

      expect(loading.value).toBe(false)

      const patients = await get()

      expect(patients).toEqual(mockPatients)
      expect(getPatientsProcedure).toHaveBeenCalledTimes(1)
      expect(loading.value).toBe(false)
    })

    it('should update storage store after loading', async () => {
      const { get } = usePatients()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      await get()

      expect(storageStore.getData('patients')).toEqual(mockPatients)
    })
  })

  describe('load', () => {
    it('should load patients successfully', async () => {
      const { load, loading } = usePatients()

      expect(loading.value).toBe(false)

      const loadPromise = load()

      expect(loading.value).toBe(true)

      await loadPromise
      await nextTick()

      expect(loading.value).toBe(false)
      expect(getPatientsProcedure).toHaveBeenCalledTimes(1)
    })

    it('should update storage store after loading', async () => {
      const { load } = usePatients()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      await load()

      expect(storageStore.getData('patients')).toEqual(mockPatients)
    })

    it('should handle loading errors and show toast', async () => {
      const { load, loading } = usePatients()
      const errorMessage = 'Network error'

      ;(getPatientsProcedure as any).mockRejectedValueOnce(new Error(errorMessage))

      await load()
      await nextTick()

      expect(loading.value).toBe(false)
      expect(mockShowToast).toHaveBeenCalledWith('errors.loadingPatients', 'error')
      expect(mockT).toHaveBeenCalledWith('errors.loadingPatients')
    })

    it('should set loading to false even if an error occurs', async () => {
      const { load, loading } = usePatients()

      ;(getPatientsProcedure as any).mockRejectedValueOnce(new Error('Error'))

      expect(loading.value).toBe(false)

      const loadPromise = load()
      expect(loading.value).toBe(true)

      await loadPromise
      await nextTick()

      expect(loading.value).toBe(false)
    })
  })

  describe('loading state', () => {
    it('should maintain loading state correctly during multiple operations', async () => {
      const { load, loading } = usePatients()

      expect(loading.value).toBe(false)

      await load()
      expect(loading.value).toBe(false)

      const loadPromise = load()
      expect(loading.value).toBe(true)
      await loadPromise
      expect(loading.value).toBe(false)
    })
  })

  describe('integration', () => {
    it('should work correctly with storageStore, procedure, and toastable', async () => {
      const { get, load } = usePatients()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      const firstResult = await get()
      expect(firstResult).toEqual(mockPatients)
      expect(getPatientsProcedure).toHaveBeenCalledTimes(1)

      const secondResult = await get()
      expect(secondResult).toEqual(mockPatients)
      expect(getPatientsProcedure).toHaveBeenCalledTimes(1)

      await load()
      expect(getPatientsProcedure).toHaveBeenCalledTimes(2)
      expect(storageStore.getData('patients')).toEqual(mockPatients)
    })

    it('should handle empty patient list', async () => {
      ;(getPatientsProcedure as any).mockResolvedValueOnce([])

      const { get } = usePatients()
      const patients = await get()

      expect(patients).toEqual([])
      expect(patients).toHaveLength(0)
    })
  })
})
