import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getPatients, getPatient, ApiError } from '../../../src/procedures/Patients/patients'

describe('Patients', () => {
  const originalEnv = import.meta.env.VITE_API_URL

  beforeEach(() => {
    global.fetch = vi.fn()
    ;(import.meta.env as any).VITE_API_URL = 'http://localhost:3001/api'
  })

  afterEach(() => {
    vi.restoreAllMocks()
    ;(import.meta.env as any).VITE_API_URL = originalEnv
  })

  it('should fetch patients', async () => {
    const mockPatients = [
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
    ]

    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockPatients,
    })

    const patients = await getPatients()

    expect(patients).toBeDefined()
    expect(patients).toEqual(mockPatients)
    expect(global.fetch).toHaveBeenCalledTimes(1)
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/patients'),
      expect.objectContaining({
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
    )
  })

  it('should throw error when VITE_API_URL is not defined', async () => {
    ;(import.meta.env as any).VITE_API_URL = ''

    await expect(getPatients()).rejects.toThrow('VITE_API_URL environment variable is not defined')
  })

  it('should handle HTTP errors (response not ok)', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    })

    try {
      await getPatients()
      expect.fail('Should have thrown an error')
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError)
      expect((error as Error).message).toContain('Failed to fetch patients')
    }
  })

  it('should handle network errors', async () => {
    ;(global.fetch as any).mockRejectedValueOnce(new TypeError('Network error'))

    await expect(getPatients()).rejects.toThrow('Network error: Unable to connect to the server')
  })

  it('should handle timeout errors', async () => {
    const timeoutError = new DOMException('Timeout', 'TimeoutError')
    ;(global.fetch as any).mockRejectedValueOnce(timeoutError)

    await expect(getPatients()).rejects.toThrow(
      'Request timeout: The server took too long to respond'
    )
  })

  it('should rethrow ApiError without modification', async () => {
    const apiError = new ApiError('Custom API Error', 500, 'Internal Server Error')
    ;(global.fetch as any).mockRejectedValueOnce(apiError)

    await expect(getPatients()).rejects.toThrow(apiError)
  })

  it('should rethrow unknown errors', async () => {
    const unknownError = new Error('Unknown error')
    ;(global.fetch as any).mockRejectedValueOnce(unknownError)

    await expect(getPatients()).rejects.toThrow(unknownError)
  })

  describe('getPatient', () => {
    it('should fetch a single patient by id', async () => {
      const mockPatient = {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '1990-01-01',
        gender: 'M' as const,
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        address: '123 Main St',
        bloodType: 'O+',
        allergies: ['peanuts'],
        medicalHistory: 'None',
        doctor: 'Dr. Smith',
        lastVisit: '2024-01-01',
        createdAt: '2023-01-01',
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockPatient,
      })

      const patient = await getPatient(1)

      expect(patient).toBeDefined()
      expect(patient).toEqual(mockPatient)
      expect(global.fetch).toHaveBeenCalledTimes(1)
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/patients/1'),
        expect.objectContaining({
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
      )
    })

    it('should throw error when VITE_API_URL is not defined', async () => {
      ;(import.meta.env as any).VITE_API_URL = ''

      await expect(getPatient(1)).rejects.toThrow(
        'VITE_API_URL environment variable is not defined'
      )
    })

    it('should handle HTTP errors (response not ok)', async () => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      })

      try {
        await getPatient(1)
        expect.fail('Should have thrown an error')
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError)
        expect((error as Error).message).toContain('Failed to fetch patient')
      }
    })

    it('should handle network errors', async () => {
      ;(global.fetch as any).mockRejectedValueOnce(new TypeError('Network error'))

      await expect(getPatient(1)).rejects.toThrow('Network error: Unable to connect to the server')
    })

    it('should handle timeout errors', async () => {
      const timeoutError = new DOMException('Timeout', 'TimeoutError')
      ;(global.fetch as any).mockRejectedValueOnce(timeoutError)

      await expect(getPatient(1)).rejects.toThrow(
        'Request timeout: The server took too long to respond'
      )
    })

    it('should rethrow ApiError without modification', async () => {
      const apiError = new ApiError('Custom API Error', 500, 'Internal Server Error')
      ;(global.fetch as any).mockRejectedValueOnce(apiError)

      await expect(getPatient(1)).rejects.toThrow(apiError)
    })

    it('should rethrow unknown errors', async () => {
      const unknownError = new Error('Unknown error')
      ;(global.fetch as any).mockRejectedValueOnce(unknownError)

      await expect(getPatient(1)).rejects.toThrow(unknownError)
    })
  })
})
