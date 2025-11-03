import { describe, it, expect } from 'vitest'
import getPatients from '../../../src/procedures/Patients/patients'

describe('Patients', () => {
  it('should fetch patients', async () => {
    const patients = await getPatients()
    expect(patients).toBeDefined()
  })
})