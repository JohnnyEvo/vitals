import type { Measurement } from '../procedures/Patients/measurements'

export type FormattedMeasurement = Omit<Measurement, 'value' | 'timestamp'> & {
  value: string | number
  timestamp: string
}

const formatDate = ({ timestamp, locale }: { timestamp: string; locale: string }): string => {
  return new Date(timestamp).toLocaleDateString(locale)
}

export const formatMeasurement = ({
  measurement,
  locale,
}: {
  measurement: Measurement
  locale: string
}): FormattedMeasurement => {
  const formatted: FormattedMeasurement = {
    ...measurement,
    value: measurement.value || '',
    timestamp: formatDate({ timestamp: measurement.timestamp, locale }),
  }

  if (measurement.type === 'blood_pressure' && measurement.systolic && measurement.diastolic) {
    formatted.value = `${measurement.systolic}/${measurement.diastolic}`
  }

  return formatted
}

export const formatMeasurements = ({
  measurements,
  locale,
}: {
  measurements: Measurement[]
  locale: string
}): FormattedMeasurement[] => {
  return measurements.map(measurement => formatMeasurement({ measurement, locale }))
}

export const groupMeasurementsByType = ({
  measurements,
  locale,
}: {
  measurements: Measurement[]
  locale: string
}): Record<string, FormattedMeasurement[]> => {
  return measurements.reduce(
    (acc, measurement) => {
      acc[measurement.type] = acc[measurement.type] || []
      acc[measurement.type].push(formatMeasurement({ measurement, locale }))
      return acc
    },
    {} as Record<string, FormattedMeasurement[]>
  )
}
