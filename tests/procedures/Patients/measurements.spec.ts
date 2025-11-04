import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import {
  getMeasurements,
  createMeasurement,
  type Measurement,
} from '../../../src/procedures/Patients/measurements'

describe('getMeasurements', () => {
  const mockPatientId = 123
  const mockApiUrl = 'http://localhost:3000'

  beforeEach(() => {
    vi.stubEnv('VITE_API_URL', mockApiUrl)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  describe('Successful API Calls', () => {
    it('fetches measurements for a given patient ID', async () => {
      const mockMeasurements: Measurement[] = [
        {
          id: 1,
          patientId: mockPatientId,
          type: 'blood_pressure',
          systolic: 120,
          diastolic: 80,
          unit: 'mmHg',
          notes: 'Normal reading',
          measuredBy: 'Dr. Martin',
          timestamp: '2024-10-15T10:30:00Z',
        },
        {
          id: 2,
          patientId: mockPatientId,
          type: 'heart_rate',
          value: 72,
          unit: 'bpm',
          notes: 'Regular rhythm',
          measuredBy: 'Nurse Smith',
          timestamp: '2024-10-15T10:35:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockMeasurements,
      })

      const result = await getMeasurements(mockPatientId)

      expect(fetch).toHaveBeenCalledWith(`${mockApiUrl}/measurements?patientId=${mockPatientId}`)
      expect(result).toEqual(mockMeasurements)
      expect(result).toHaveLength(2)
    })

    it('fetches empty array when patient has no measurements', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      const result = await getMeasurements(mockPatientId)

      expect(result).toEqual([])
      expect(result).toHaveLength(0)
    })

    it('constructs correct API URL with patient ID', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await getMeasurements(456)

      expect(fetch).toHaveBeenCalledWith(`${mockApiUrl}/measurements?patientId=456`)
    })
  })

  describe('Different Measurement Types', () => {
    it('handles blood pressure measurements with systolic and diastolic', async () => {
      const bloodPressureMeasurement: Measurement[] = [
        {
          id: 1,
          patientId: mockPatientId,
          type: 'blood_pressure',
          systolic: 130,
          diastolic: 85,
          unit: 'mmHg',
          notes: 'Slightly elevated',
          measuredBy: 'Dr. Martin',
          timestamp: '2024-10-15T10:30:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => bloodPressureMeasurement,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].type).toBe('blood_pressure')
      expect(result[0].systolic).toBe(130)
      expect(result[0].diastolic).toBe(85)
    })

    it('handles glucose measurements with value', async () => {
      const glucoseMeasurement: Measurement[] = [
        {
          id: 2,
          patientId: mockPatientId,
          type: 'glucose',
          value: 95,
          unit: 'mg/dL',
          notes: 'Fasting glucose',
          measuredBy: 'Nurse Smith',
          timestamp: '2024-10-15T08:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => glucoseMeasurement,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].type).toBe('glucose')
      expect(result[0].value).toBe(95)
      expect(result[0].unit).toBe('mg/dL')
    })

    it('handles weight measurements', async () => {
      const weightMeasurement: Measurement[] = [
        {
          id: 3,
          patientId: mockPatientId,
          type: 'weight',
          value: 75.5,
          unit: 'kg',
          notes: 'Regular checkup',
          measuredBy: 'Nurse Johnson',
          timestamp: '2024-10-15T09:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => weightMeasurement,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].type).toBe('weight')
      expect(result[0].value).toBe(75.5)
    })

    it('handles cholesterol measurements', async () => {
      const cholesterolMeasurement: Measurement[] = [
        {
          id: 4,
          patientId: mockPatientId,
          type: 'cholesterol',
          value: 180,
          unit: 'mg/dL',
          notes: 'Total cholesterol',
          measuredBy: 'Dr. Wilson',
          timestamp: '2024-10-15T11:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => cholesterolMeasurement,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].type).toBe('cholesterol')
    })

    it('handles temperature measurements', async () => {
      const temperatureMeasurement: Measurement[] = [
        {
          id: 5,
          patientId: mockPatientId,
          type: 'temperature',
          value: 37.2,
          unit: '°C',
          notes: 'Normal temperature',
          measuredBy: 'Nurse Davis',
          timestamp: '2024-10-15T12:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => temperatureMeasurement,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].type).toBe('temperature')
      expect(result[0].value).toBe(37.2)
    })

    it('handles heart rate measurements', async () => {
      const heartRateMeasurement: Measurement[] = [
        {
          id: 6,
          patientId: mockPatientId,
          type: 'heart_rate',
          value: 68,
          unit: 'bpm',
          notes: 'Resting heart rate',
          measuredBy: 'Dr. Brown',
          timestamp: '2024-10-15T13:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => heartRateMeasurement,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].type).toBe('heart_rate')
    })
  })

  describe('Error Handling', () => {
    it('throws error when API response is not ok', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      })

      await expect(getMeasurements(mockPatientId)).rejects.toThrow('Failed to fetch measurements')
    })

    it('throws error on 500 Internal Server Error', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      })

      await expect(getMeasurements(mockPatientId)).rejects.toThrow('Failed to fetch measurements')
    })

    it('throws error on network failure', async () => {
      global.fetch = vi.fn().mockRejectedValue(new Error('Network error'))

      await expect(getMeasurements(mockPatientId)).rejects.toThrow('Network error')
    })

    it('throws error on 401 Unauthorized', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        statusText: 'Unauthorized',
      })

      await expect(getMeasurements(mockPatientId)).rejects.toThrow('Failed to fetch measurements')
    })
  })

  describe('Multiple Measurements', () => {
    it('handles multiple measurements of different types', async () => {
      const multipleMeasurements: Measurement[] = [
        {
          id: 1,
          patientId: mockPatientId,
          type: 'blood_pressure',
          systolic: 120,
          diastolic: 80,
          unit: 'mmHg',
          notes: 'Normal',
          measuredBy: 'Dr. Martin',
          timestamp: '2024-10-15T10:00:00Z',
        },
        {
          id: 2,
          patientId: mockPatientId,
          type: 'glucose',
          value: 95,
          unit: 'mg/dL',
          notes: 'Fasting',
          measuredBy: 'Nurse Smith',
          timestamp: '2024-10-15T10:30:00Z',
        },
        {
          id: 3,
          patientId: mockPatientId,
          type: 'weight',
          value: 75,
          unit: 'kg',
          notes: 'Regular',
          measuredBy: 'Nurse Johnson',
          timestamp: '2024-10-15T11:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => multipleMeasurements,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result).toHaveLength(3)
      expect(result[0].type).toBe('blood_pressure')
      expect(result[1].type).toBe('glucose')
      expect(result[2].type).toBe('weight')
    })

    it('preserves measurement order from API', async () => {
      const orderedMeasurements: Measurement[] = [
        {
          id: 3,
          patientId: mockPatientId,
          type: 'weight',
          value: 75,
          unit: 'kg',
          notes: 'Latest',
          measuredBy: 'Nurse',
          timestamp: '2024-10-15T12:00:00Z',
        },
        {
          id: 2,
          patientId: mockPatientId,
          type: 'glucose',
          value: 95,
          unit: 'mg/dL',
          notes: 'Middle',
          measuredBy: 'Nurse',
          timestamp: '2024-10-15T11:00:00Z',
        },
        {
          id: 1,
          patientId: mockPatientId,
          type: 'blood_pressure',
          systolic: 120,
          diastolic: 80,
          unit: 'mmHg',
          notes: 'Oldest',
          measuredBy: 'Doctor',
          timestamp: '2024-10-15T10:00:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => orderedMeasurements,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].id).toBe(3)
      expect(result[1].id).toBe(2)
      expect(result[2].id).toBe(1)
    })
  })

  describe('Edge Cases', () => {
    it('handles patient ID of 0', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await getMeasurements(0)

      expect(fetch).toHaveBeenCalledWith(`${mockApiUrl}/measurements?patientId=0`)
    })

    it('handles very large patient IDs', async () => {
      const largeId = 999999999
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await getMeasurements(largeId)

      expect(fetch).toHaveBeenCalledWith(`${mockApiUrl}/measurements?patientId=${largeId}`)
    })

    it('handles measurements with empty notes', async () => {
      const measurementWithEmptyNotes: Measurement[] = [
        {
          id: 1,
          patientId: mockPatientId,
          type: 'heart_rate',
          value: 72,
          unit: 'bpm',
          notes: '',
          measuredBy: 'Dr. Martin',
          timestamp: '2024-10-15T10:30:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => measurementWithEmptyNotes,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].notes).toBe('')
    })

    it('handles measurements with special characters in notes', async () => {
      const measurementWithSpecialChars: Measurement[] = [
        {
          id: 1,
          patientId: mockPatientId,
          type: 'blood_pressure',
          systolic: 120,
          diastolic: 80,
          unit: 'mmHg',
          notes: "Patient's BP après l'exercice & repos",
          measuredBy: 'Dr. Jean-François',
          timestamp: '2024-10-15T10:30:00Z',
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => measurementWithSpecialChars,
      })

      const result = await getMeasurements(mockPatientId)

      expect(result[0].notes).toContain('après')
      expect(result[0].measuredBy).toContain('Jean-François')
    })
  })
})

describe('createMeasurement', () => {
  const mockApiUrl = 'http://localhost:3000'

  beforeEach(() => {
    vi.stubEnv('VITE_API_URL', mockApiUrl)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  describe('Successful Creation', () => {
    it('creates a new measurement and returns it', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 1,
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => createdMeasurement,
      })

      const result = await createMeasurement(newMeasurementData)

      expect(fetch).toHaveBeenCalledWith(`${mockApiUrl}/measurements`, {
        method: 'POST',
        body: JSON.stringify(newMeasurementData),
        headers: {
          'Content-Type': 'application/json',
        },
      })
      expect(result).toEqual(createdMeasurement)
    })

    it('sends correct headers in POST request', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 456,
        type: 'temperature',
        value: 98.6,
        unit: '°F',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Normal temperature',
        measuredBy: 'Nurse',
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...newMeasurementData, id: 2 }),
      })

      await createMeasurement(newMeasurementData)

      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: {
            'Content-Type': 'application/json',
          },
        })
      )
    })

    it('sends correct body in POST request', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 789,
        type: 'weight',
        value: 75,
        unit: 'kg',
        timestamp: '2024-01-06T10:00:00Z',
        notes: 'Weekly weigh-in',
        measuredBy: 'Nurse',
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...newMeasurementData, id: 3 }),
      })

      await createMeasurement(newMeasurementData)

      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          body: JSON.stringify(newMeasurementData),
        })
      )
    })
  })

  describe('Error Handling', () => {
    it('throws error when API returns non-ok response', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 500,
      })

      await expect(createMeasurement(newMeasurementData)).rejects.toThrow(
        'Failed to create measurement'
      )
    })

    it('throws error when API returns 400 Bad Request', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 400,
      })

      await expect(createMeasurement(newMeasurementData)).rejects.toThrow(
        'Failed to create measurement'
      )
    })

    it('throws error when API returns 404 Not Found', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 999,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 404,
      })

      await expect(createMeasurement(newMeasurementData)).rejects.toThrow(
        'Failed to create measurement'
      )
    })

    it('throws error when network request fails', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'glucose',
        value: 110,
        unit: 'mg/dL',
        timestamp: '2024-01-05T10:00:00Z',
        notes: 'Fasting glucose',
        measuredBy: 'Dr. Jones',
      }

      global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'))

      await expect(createMeasurement(newMeasurementData)).rejects.toThrow('Network error')
    })
  })

  describe('API Integration', () => {
    it('uses correct API URL from environment', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'cholesterol',
        value: 180,
        unit: 'mg/dL',
        timestamp: '2024-01-07T10:00:00Z',
        notes: 'Annual checkup',
        measuredBy: 'Dr. Smith',
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...newMeasurementData, id: 4 }),
      })

      await createMeasurement(newMeasurementData)

      expect(fetch).toHaveBeenCalledWith(`${mockApiUrl}/measurements`, expect.any(Object))
    })

    it('handles measurement with all optional fields', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'blood_pressure',
        value: 120,
        systolic: 120,
        diastolic: 80,
        unit: 'mmHg',
        timestamp: '2024-01-08T10:00:00Z',
        notes: 'Morning reading with all fields',
        measuredBy: 'Dr. Brown',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 5,
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => createdMeasurement,
      })

      const result = await createMeasurement(newMeasurementData)

      expect(result).toEqual(createdMeasurement)
      expect(result).toHaveProperty('systolic', 120)
      expect(result).toHaveProperty('diastolic', 80)
    })

    it('handles measurement with minimal fields', async () => {
      const newMeasurementData: Omit<Measurement, 'id'> = {
        patientId: 123,
        type: 'heart_rate',
        value: 72,
        unit: 'bpm',
        timestamp: '2024-01-09T10:00:00Z',
        notes: '',
        measuredBy: 'Nurse',
      }

      const createdMeasurement: Measurement = {
        ...newMeasurementData,
        id: 6,
      }

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => createdMeasurement,
      })

      const result = await createMeasurement(newMeasurementData)

      expect(result).toEqual(createdMeasurement)
    })
  })
})
