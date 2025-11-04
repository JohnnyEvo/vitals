export type MeasurementType =
  | 'blood_pressure'
  | 'glucose'
  | 'weight'
  | 'cholesterol'
  | 'temperature'
  | 'heart_rate'

export type Measurement = {
  id: number
  patientId: number
  type: MeasurementType
  systolic?: number
  diastolic?: number
  value?: number
  unit: string
  notes: string
  measuredBy: string
  timestamp: string
}

export const getMeasurements = async (patientId: number): Promise<Measurement[]> => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/measurements?patientId=${patientId}`
  )
  if (!response.ok) {
    throw new Error('Failed to fetch measurements')
  }
  return response.json()
}

export const createMeasurement = async (
  measurement: Omit<Measurement, 'id'>
): Promise<Measurement> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/measurements`, {
    method: 'POST',
    body: JSON.stringify(measurement),
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) {
    throw new Error('Failed to create measurement')
  }
  return response.json()
}
