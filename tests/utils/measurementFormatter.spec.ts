import { describe, it, expect } from 'vitest'
import {
  formatMeasurement,
  formatMeasurements,
  groupMeasurementsByType,
  type FormattedMeasurement,
} from '../../src/utils/measurementFormatter'
import type { Measurement } from '../../src/procedures/Patients/measurements'

describe('measurementFormatter', () => {
  const mockMeasurement: Measurement = {
    id: 1,
    patientId: 1,
    type: 'heart_rate',
    value: 72,
    unit: 'bpm',
    timestamp: '2024-01-15T10:30:00Z',
    notes: 'Regular checkup',
    measuredBy: 'Dr. Smith',
  }

  const mockBloodPressureMeasurement: Measurement = {
    id: 2,
    patientId: 1,
    type: 'blood_pressure',
    value: 120,
    systolic: 120,
    diastolic: 80,
    unit: 'mmHg',
    timestamp: '2024-01-15T10:35:00Z',
    notes: 'Normal reading',
    measuredBy: 'Nurse Johnson',
  }

  describe('formatMeasurement', () => {
    it('formats a standard measurement correctly', () => {
      const result = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'en-US',
      })

      expect(result).toHaveProperty('id', 1)
      expect(result).toHaveProperty('type', 'heart_rate')
      expect(result).toHaveProperty('value')
      expect(result).toHaveProperty('timestamp')
      expect(typeof result.timestamp).toBe('string')
    })

    it('formats timestamp as localized date string', () => {
      const result = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'en-US',
      })

      expect(result.timestamp).toBeTruthy()
      expect(result.timestamp).not.toBe(mockMeasurement.timestamp)
    })

    it('preserves all measurement properties', () => {
      const result = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'en-US',
      })

      expect(result.id).toBe(mockMeasurement.id)
      expect(result.patientId).toBe(mockMeasurement.patientId)
      expect(result.type).toBe(mockMeasurement.type)
      expect(result.unit).toBe(mockMeasurement.unit)
      expect(result.notes).toBe(mockMeasurement.notes)
      expect(result.measuredBy).toBe(mockMeasurement.measuredBy)
    })

    it('formats blood pressure measurement with systolic/diastolic', () => {
      const result = formatMeasurement({
        measurement: mockBloodPressureMeasurement,
        locale: 'en-US',
      })

      expect(result.value).toBe('120/80')
    })

    it('handles measurement without systolic/diastolic', () => {
      const result = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'en-US',
      })

      expect(result.value).toBe(72)
    })

    it('handles empty value as empty string', () => {
      const measurementWithoutValue: Measurement = {
        ...mockMeasurement,
        value: 0,
      }

      const result = formatMeasurement({
        measurement: measurementWithoutValue,
        locale: 'en-US',
      })

      expect(result.value).toBe('')
    })

    it('formats with different locales correctly', () => {
      const resultEN = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'en-US',
      })

      const resultFR = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'fr-FR',
      })

      expect(resultEN.timestamp).toBeTruthy()
      expect(resultFR.timestamp).toBeTruthy()
    })

    it('handles blood pressure with only systolic', () => {
      const partialBloodPressure: Measurement = {
        ...mockBloodPressureMeasurement,
        diastolic: undefined,
      }

      const result = formatMeasurement({
        measurement: partialBloodPressure,
        locale: 'en-US',
      })

      expect(result.value).not.toContain('/')
    })

    it('handles blood pressure with only diastolic', () => {
      const partialBloodPressure: Measurement = {
        ...mockBloodPressureMeasurement,
        systolic: undefined,
      }

      const result = formatMeasurement({
        measurement: partialBloodPressure,
        locale: 'en-US',
      })

      expect(result.value).not.toContain('/')
    })
  })

  describe('formatMeasurements', () => {
    const mockMeasurements: Measurement[] = [
      mockMeasurement,
      mockBloodPressureMeasurement,
      {
        id: 3,
        patientId: 1,
        type: 'temperature',
        value: 37.5,
        unit: '°C',
        timestamp: '2024-01-15T10:40:00Z',
        notes: '',
        measuredBy: 'Dr. Smith',
      },
    ]

    it('formats multiple measurements', () => {
      const result = formatMeasurements({
        measurements: mockMeasurements,
        locale: 'en-US',
      })

      expect(result).toHaveLength(3)
      expect(result[0]).toHaveProperty('timestamp')
      expect(result[1]).toHaveProperty('timestamp')
      expect(result[2]).toHaveProperty('timestamp')
    })

    it('maintains order of measurements', () => {
      const result = formatMeasurements({
        measurements: mockMeasurements,
        locale: 'en-US',
      })

      expect(result[0].id).toBe(1)
      expect(result[1].id).toBe(2)
      expect(result[2].id).toBe(3)
    })

    it('handles empty array', () => {
      const result = formatMeasurements({
        measurements: [],
        locale: 'en-US',
      })

      expect(result).toEqual([])
    })

    it('handles single measurement', () => {
      const result = formatMeasurements({
        measurements: [mockMeasurement],
        locale: 'en-US',
      })

      expect(result).toHaveLength(1)
      expect(result[0].id).toBe(mockMeasurement.id)
    })

    it('applies correct formatting to each measurement', () => {
      const result = formatMeasurements({
        measurements: mockMeasurements,
        locale: 'en-US',
      })

      result.forEach(formatted => {
        expect(formatted.timestamp).toBeTruthy()
        expect(typeof formatted.timestamp).toBe('string')
      })
    })
  })

  describe('groupMeasurementsByType', () => {
    const mixedMeasurements: Measurement[] = [
      mockMeasurement,
      mockBloodPressureMeasurement,
      {
        id: 3,
        patientId: 1,
        type: 'heart_rate',
        value: 75,
        unit: 'bpm',
        timestamp: '2024-01-16T10:30:00Z',
        notes: '',
        measuredBy: 'Dr. Smith',
      },
      {
        id: 4,
        patientId: 1,
        type: 'temperature',
        value: 37.5,
        unit: '°C',
        timestamp: '2024-01-15T10:40:00Z',
        notes: '',
        measuredBy: 'Nurse Johnson',
      },
    ]

    it('groups measurements by type', () => {
      const result = groupMeasurementsByType({
        measurements: mixedMeasurements,
        locale: 'en-US',
      })

      expect(result).toHaveProperty('heart_rate')
      expect(result).toHaveProperty('blood_pressure')
      expect(result).toHaveProperty('temperature')
    })

    it('groups multiple measurements of same type together', () => {
      const result = groupMeasurementsByType({
        measurements: mixedMeasurements,
        locale: 'en-US',
      })

      expect(result.heart_rate).toHaveLength(2)
      expect(result.blood_pressure).toHaveLength(1)
      expect(result.temperature).toHaveLength(1)
    })

    it('formats measurements within each group', () => {
      const result = groupMeasurementsByType({
        measurements: mixedMeasurements,
        locale: 'en-US',
      })

      result.heart_rate.forEach(measurement => {
        expect(typeof measurement.timestamp).toBe('string')
      })
    })

    it('handles empty array', () => {
      const result = groupMeasurementsByType({
        measurements: [],
        locale: 'en-US',
      })

      expect(result).toEqual({})
    })

    it('handles single measurement', () => {
      const result = groupMeasurementsByType({
        measurements: [mockMeasurement],
        locale: 'en-US',
      })

      expect(Object.keys(result)).toHaveLength(1)
      expect(result.heart_rate).toHaveLength(1)
    })

    it('handles single type with multiple measurements', () => {
      const sameTypeMeasurements = [
        mockMeasurement,
        { ...mockMeasurement, id: 2, timestamp: '2024-01-16T10:30:00Z' },
        { ...mockMeasurement, id: 3, timestamp: '2024-01-17T10:30:00Z' },
      ]

      const result = groupMeasurementsByType({
        measurements: sameTypeMeasurements,
        locale: 'en-US',
      })

      expect(Object.keys(result)).toHaveLength(1)
      expect(result.heart_rate).toHaveLength(3)
    })

    it('maintains measurement order within groups', () => {
      const result = groupMeasurementsByType({
        measurements: mixedMeasurements,
        locale: 'en-US',
      })

      expect(result.heart_rate[0].id).toBe(1)
      expect(result.heart_rate[1].id).toBe(3)
    })

    it('creates correct type keys', () => {
      const result = groupMeasurementsByType({
        measurements: mixedMeasurements,
        locale: 'en-US',
      })

      const keys = Object.keys(result)
      expect(keys).toContain('heart_rate')
      expect(keys).toContain('blood_pressure')
      expect(keys).toContain('temperature')
    })

    it('formats blood pressure values correctly in groups', () => {
      const result = groupMeasurementsByType({
        measurements: [mockBloodPressureMeasurement],
        locale: 'en-US',
      })

      expect(result.blood_pressure[0].value).toBe('120/80')
    })
  })

  describe('Edge Cases', () => {
    it('handles measurements with null/undefined notes', () => {
      const measurementWithoutNotes: Measurement = {
        ...mockMeasurement,
        notes: '',
      }

      const result = formatMeasurement({
        measurement: measurementWithoutNotes,
        locale: 'en-US',
      })

      expect(result.notes).toBe('')
    })

    it('handles very long notes', () => {
      const longNotes = 'A'.repeat(1000)
      const measurementWithLongNotes: Measurement = {
        ...mockMeasurement,
        notes: longNotes,
      }

      const result = formatMeasurement({
        measurement: measurementWithLongNotes,
        locale: 'en-US',
      })

      expect(result.notes).toBe(longNotes)
    })

    it('handles special characters in notes', () => {
      const specialNotes = 'Test & <special> "characters"'
      const measurementWithSpecialChars: Measurement = {
        ...mockMeasurement,
        notes: specialNotes,
      }

      const result = formatMeasurement({
        measurement: measurementWithSpecialChars,
        locale: 'en-US',
      })

      expect(result.notes).toBe(specialNotes)
    })

    it('handles very large values', () => {
      const largeValueMeasurement: Measurement = {
        ...mockMeasurement,
        value: 999999999,
      }

      const result = formatMeasurement({
        measurement: largeValueMeasurement,
        locale: 'en-US',
      })

      expect(result.value).toBe(999999999)
    })

    it('handles decimal values', () => {
      const decimalMeasurement: Measurement = {
        ...mockMeasurement,
        value: 37.567,
      }

      const result = formatMeasurement({
        measurement: decimalMeasurement,
        locale: 'en-US',
      })

      expect(result.value).toBe(37.567)
    })

    it('handles negative values', () => {
      const negativeMeasurement: Measurement = {
        ...mockMeasurement,
        value: -5,
      }

      const result = formatMeasurement({
        measurement: negativeMeasurement,
        locale: 'en-US',
      })

      expect(result.value).toBe(-5)
    })

    it('handles invalid date strings gracefully', () => {
      const invalidDateMeasurement: Measurement = {
        ...mockMeasurement,
        timestamp: 'invalid-date',
      }

      const result = formatMeasurement({
        measurement: invalidDateMeasurement,
        locale: 'en-US',
      })

      expect(result.timestamp).toBeTruthy()
    })
  })

  describe('Type Safety', () => {
    it('returns FormattedMeasurement type', () => {
      const result = formatMeasurement({
        measurement: mockMeasurement,
        locale: 'en-US',
      })

      const formatted: FormattedMeasurement = result
      expect(formatted).toBeTruthy()
    })

    it('returns array of FormattedMeasurement for formatMeasurements', () => {
      const result = formatMeasurements({
        measurements: [mockMeasurement],
        locale: 'en-US',
      })

      const formatted: FormattedMeasurement[] = result
      expect(formatted).toHaveLength(1)
    })

    it('returns Record of FormattedMeasurement arrays for groupMeasurementsByType', () => {
      const result = groupMeasurementsByType({
        measurements: [mockMeasurement],
        locale: 'en-US',
      })

      const grouped: Record<string, FormattedMeasurement[]> = result
      expect(grouped).toBeTruthy()
    })
  })
})

