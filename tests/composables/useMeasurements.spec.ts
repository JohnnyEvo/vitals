import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { setActivePinia, createPinia } from 'pinia'
import useMeasurements from '../../src/composables/useMeasurements'
import type { Measurement } from '../../src/procedures/Patients/measurements'

vi.mock('../../src/procedures/Patients/measurements', () => ({
  getMeasurements: vi.fn(),
  createMeasurement: vi.fn(),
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

import { getMeasurements, createMeasurement } from '../../src/procedures/Patients/measurements'
import { useToastable } from '../../src/composables/useToastable'
import { useI18n } from 'vue-i18n'
import { useStorageStore } from '../../src/stores/storageStore'

describe('useMeasurements', () => {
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
    ;(getMeasurements as any).mockResolvedValue(mockMeasurements)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('get', () => {
    it('should return measurements from cache if available', async () => {
      const { get } = useMeasurements()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      storageStore.setData('measurements-1', mockMeasurements)

      const measurements = await get({ patientId: 1 })

      expect(measurements).toEqual(mockMeasurements)
      expect(getMeasurements).not.toHaveBeenCalled()
    })

    it('should load measurements if not in cache', async () => {
      const { get, loading } = useMeasurements()

      expect(loading.value).toBe(false)

      const measurements = await get({ patientId: 1 })

      expect(measurements).toEqual(mockMeasurements)
      expect(getMeasurements).toHaveBeenCalledTimes(1)
      expect(getMeasurements).toHaveBeenCalledWith(1)
      expect(loading.value).toBe(false)
    })

    it('should update storage store after loading', async () => {
      const { get } = useMeasurements()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      await get({ patientId: 1 })

      expect(storageStore.getData('measurements-1')).toEqual(mockMeasurements)
    })

    it('should call load with correct patientId', async () => {
      const { get } = useMeasurements()

      await get({ patientId: 42 })

      expect(getMeasurements).toHaveBeenCalledWith(42)
    })

    it('should cache measurements separately per patient', async () => {
      const { get } = useMeasurements()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      const patient1Measurements = [mockMeasurements[0]]
      const patient2Measurements = [mockMeasurements[1]]

      ;(getMeasurements as any).mockResolvedValueOnce(patient1Measurements)
      await get({ patientId: 1 })
      ;(getMeasurements as any).mockResolvedValueOnce(patient2Measurements)
      await get({ patientId: 2 })

      expect(storageStore.getData('measurements-1')).toEqual(patient1Measurements)
      expect(storageStore.getData('measurements-2')).toEqual(patient2Measurements)
    })
  })

  describe('load', () => {
    it('should load measurements successfully', async () => {
      const { load, loading } = useMeasurements()

      expect(loading.value).toBe(false)

      const loadPromise = load({ patientId: 1 })

      expect(loading.value).toBe(true)

      await loadPromise
      await nextTick()

      expect(loading.value).toBe(false)
      expect(getMeasurements).toHaveBeenCalledTimes(1)
      expect(getMeasurements).toHaveBeenCalledWith(1)
    })

    it('should update storage store after loading', async () => {
      const { load } = useMeasurements()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      await load({ patientId: 1 })

      expect(storageStore.getData('measurements-1')).toEqual(mockMeasurements)
    })

    it('should handle loading errors and show toast', async () => {
      const { load, loading } = useMeasurements()
      const errorMessage = 'Network error'

      ;(getMeasurements as any).mockRejectedValueOnce(new Error(errorMessage))

      await load({ patientId: 1 })
      await nextTick()

      expect(loading.value).toBe(false)
      expect(mockShowToast).toHaveBeenCalledWith('errors.loadingMeasurements', 'error')
      expect(mockT).toHaveBeenCalledWith('errors.loadingMeasurements')
    })

    it('should set loading to false even if an error occurs', async () => {
      const { load, loading } = useMeasurements()

      ;(getMeasurements as any).mockRejectedValueOnce(new Error('Error'))

      expect(loading.value).toBe(false)

      const loadPromise = load({ patientId: 1 })
      expect(loading.value).toBe(true)

      await loadPromise
      await nextTick()

      expect(loading.value).toBe(false)
    })

    it('should load measurements with different patientId', async () => {
      const otherMeasurements: Measurement[] = [
        {
          ...mockMeasurements[0],
          id: 99,
          patientId: 99,
        },
      ]

      ;(getMeasurements as any).mockResolvedValueOnce(otherMeasurements)

      const { load } = useMeasurements()
      await load({ patientId: 99 })

      expect(getMeasurements).toHaveBeenCalledWith(99)
    })

    it('should log errors to console', async () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const { load } = useMeasurements()
      const error = new Error('Test error')

      ;(getMeasurements as any).mockRejectedValueOnce(error)

      await load({ patientId: 1 })

      expect(consoleSpy).toHaveBeenCalledWith('Error loading measurements:', error)

      consoleSpy.mockRestore()
    })
  })

  describe('loading state', () => {
    it('should maintain loading state correctly during multiple operations', async () => {
      const { load, loading } = useMeasurements()

      expect(loading.value).toBe(false)

      await load({ patientId: 1 })
      expect(loading.value).toBe(false)

      const loadPromise = load({ patientId: 1 })
      expect(loading.value).toBe(true)
      await loadPromise
      expect(loading.value).toBe(false)
    })

    it('should be false initially', () => {
      const { loading } = useMeasurements()

      expect(loading.value).toBe(false)
    })

    it('should be reactive', async () => {
      const { load, loading } = useMeasurements()

      const loadingStates: boolean[] = []
      loadingStates.push(loading.value)

      const loadPromise = load({ patientId: 1 })
      loadingStates.push(loading.value)

      await loadPromise
      await nextTick()
      loadingStates.push(loading.value)

      expect(loadingStates).toEqual([false, true, false])
    })
  })

  describe('integration', () => {
    it('should work correctly with storageStore, procedure, and toastable', async () => {
      const { get, load } = useMeasurements()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      const firstResult = await get({ patientId: 1 })
      expect(firstResult).toEqual(mockMeasurements)
      expect(getMeasurements).toHaveBeenCalledTimes(1)

      const secondResult = await get({ patientId: 1 })
      expect(secondResult).toEqual(mockMeasurements)
      expect(getMeasurements).toHaveBeenCalledTimes(1)

      await load({ patientId: 1 })
      expect(getMeasurements).toHaveBeenCalledTimes(2)
      expect(storageStore.getData('measurements-1')).toEqual(mockMeasurements)
    })

    it('should handle different patient IDs correctly', async () => {
      const measurements1: Measurement[] = [{ ...mockMeasurements[0], id: 1, patientId: 1 }]
      const measurements2: Measurement[] = [{ ...mockMeasurements[0], id: 2, patientId: 2 }]

      ;(getMeasurements as any).mockResolvedValueOnce(measurements1)

      const { load } = useMeasurements()
      await load({ patientId: 1 })

      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()
      expect(storageStore.getData('measurements-1')).toEqual(measurements1)
      ;(getMeasurements as any).mockResolvedValueOnce(measurements2)
      await load({ patientId: 2 })
      expect(storageStore.getData('measurements-2')).toEqual(measurements2)
    })

    it('should prioritize cached data over new load', async () => {
      const { get } = useMeasurements()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      const cachedMeasurements: Measurement[] = [{ ...mockMeasurements[0], notes: 'Cached' }]
      storageStore.setData('measurements-1', cachedMeasurements)

      const result = await get({ patientId: 1 })

      expect(result).toEqual(cachedMeasurements)
      expect(getMeasurements).not.toHaveBeenCalled()
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty measurements array', async () => {
      ;(getMeasurements as any).mockResolvedValueOnce([])

      const { get } = useMeasurements()
      const measurements = await get({ patientId: 1 })

      expect(measurements).toEqual([])
    })

    it('should handle different measurement types', async () => {
      const diverseMeasurements: Measurement[] = [
        {
          id: 1,
          patientId: 1,
          type: 'temperature',
          value: 37.5,
          unit: '°C',
          timestamp: '2024-01-01T10:00:00Z',
          notes: '',
          measuredBy: 'Nurse',
        },
        {
          id: 2,
          patientId: 1,
          type: 'weight',
          value: 70,
          unit: 'kg',
          timestamp: '2024-01-01T10:00:00Z',
          notes: '',
          measuredBy: 'Nurse',
        },
      ]

      ;(getMeasurements as any).mockResolvedValueOnce(diverseMeasurements)

      const { get } = useMeasurements()
      const measurements = await get({ patientId: 1 })

      expect(measurements).toEqual(diverseMeasurements)
    })

    it('should handle concurrent requests for same patient', async () => {
      const { get } = useMeasurements()

      const [result1, result2] = await Promise.all([get({ patientId: 1 }), get({ patientId: 1 })])

      expect(result1).toEqual(mockMeasurements)
      expect(result2).toEqual(mockMeasurements)
    })

    it('should handle concurrent requests for different patients', async () => {
      const patient1Measurements = [mockMeasurements[0]]
      const patient2Measurements = [mockMeasurements[1]]

      const mockGetMeasurementsWithId = vi.fn((patientId: number) => {
        if (patientId === 1) return Promise.resolve(patient1Measurements)
        if (patientId === 2) return Promise.resolve(patient2Measurements)
        return Promise.resolve([])
      })

      ;(getMeasurements as any).mockImplementation(mockGetMeasurementsWithId)

      const { get: get1 } = useMeasurements()
      const { get: get2 } = useMeasurements()

      const result1 = await get1({ patientId: 1 })
      const result2 = await get2({ patientId: 2 })

      expect(result1).toEqual(patient1Measurements)
      expect(result2).toEqual(patient2Measurements)
    })
  })

  describe('set', () => {
    it('should create a new measurement and add it to storage', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 1,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 10,
      }

      ;(createMeasurement as any).mockResolvedValueOnce(createdMeasurement)

      const { set } = useMeasurements()
      const result = await set(newMeasurementData)

      expect(createMeasurement).toHaveBeenCalledWith(newMeasurementData)
      expect(result).toEqual(createdMeasurement)
    })

    it('should add measurement to local storage after creation', async () => {
      const storageStore = useStorageStore()

      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 1,
        type: 'temperature',
        value: 98.6,
        unit: '°F',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Normal temperature',
        measuredBy: 'Nurse',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 11,
      }

      ;(createMeasurement as any).mockResolvedValueOnce(createdMeasurement)

      const { set } = useMeasurements()
      await set(newMeasurementData)

      const storedData = storageStore.getData<Measurement[]>('measurements-1')
      expect(storedData).toContainEqual(createdMeasurement)
    })

    it('should handle errors when creating measurement', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 1,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      ;(createMeasurement as any).mockRejectedValueOnce(new Error('Network error'))

      const { set } = useMeasurements()

      await expect(set(newMeasurementData)).rejects.toThrow('Network error')
    })

    it('should add measurement to existing measurements in storage', async () => {
      const storageStore = useStorageStore()
      const existingMeasurements = [mockMeasurements[0]]
      storageStore.setData('measurements-1', existingMeasurements)

      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 1,
        type: 'weight',
        value: 75,
        unit: 'kg',
        timestamp: '2024-01-06T10:00:00Z',
        notes: 'Weekly weigh-in',
        measuredBy: 'Nurse',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 12,
      }

      ;(createMeasurement as any).mockResolvedValueOnce(createdMeasurement)

      const { set } = useMeasurements()
      await set(newMeasurementData)

      const storedData = storageStore.getData<Measurement[]>('measurements-1')
      expect(storedData).toEqual([...existingMeasurements, createdMeasurement])
    })

    it('should handle empty storage when adding measurement', async () => {
      const storageStore = useStorageStore()
      storageStore.clearData()

      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 1,
        type: 'cholesterol',
        value: 180,
        unit: 'mg/dL',
        timestamp: '2024-01-07T10:00:00Z',
        notes: 'Annual checkup',
        measuredBy: 'Dr. Smith',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 13,
      }

      ;(createMeasurement as any).mockResolvedValueOnce(createdMeasurement)

      const { set } = useMeasurements()
      await set(newMeasurementData)

      const storedData = storageStore.getData<Measurement[]>('measurements-1')
      expect(storedData).toEqual([createdMeasurement])
    })
  })
})
