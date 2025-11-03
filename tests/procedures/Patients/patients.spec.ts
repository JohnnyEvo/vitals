import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import getPatients from '../../../src/procedures/Patients/patients'

describe('Patients', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  afterEach(() => {
    vi.restoreAllMocks()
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
    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/patients'))
  })

  it('should handle fetch errors', async () => {
    ;(global.fetch as any).mockRejectedValueOnce(new Error('Network error'))

    await expect(getPatients()).rejects.toThrow('Network error')
  })
})
