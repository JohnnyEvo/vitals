import {
  getMeasurements,
  createMeasurement,
  type Measurement,
} from '../procedures/Patients/measurements'
import { useStorageStore } from '../stores/storageStore'
import { ref } from 'vue'
import { useToastable } from './useToastable'
import { useI18n } from 'vue-i18n'

const useMeasurements = () => {
  const storageStore = useStorageStore()
  const { t } = useI18n()
  const { show: showToast } = useToastable()

  const measurements = ref<Measurement[]>([])
  const loading = ref(false)

  const load = async ({ patientId }: { patientId: number }) => {
    loading.value = true
    try {
      const measurementsData = await getMeasurements(patientId)
      storageStore.setData<Measurement[]>(`measurements-${patientId}`, measurementsData)
      measurements.value = measurementsData
    } catch (error) {
      console.error('Error loading measurements:', error)
      showToast(t('errors.loadingMeasurements'), 'error')
    } finally {
      loading.value = false
    }
  }

  const get = async ({ patientId }: { patientId: number }) => {
    const measurementsData = storageStore.getData<Measurement[]>(`measurements-${patientId}`)

    if (measurementsData) {
      measurements.value = measurementsData
    } else {
      await load({ patientId })
    }

    return measurements.value
  }

  const set = async (measurement: Omit<Measurement, 'id'>) => {
    const newMeasurement = await createMeasurement(measurement)
    add(newMeasurement)
    return newMeasurement
  }

  const add = (measurement: Measurement) => {
    const storageKey = `measurements-${measurement.patientId}`
    const measurementsData = storageStore.getData<Measurement[]>(storageKey) ?? []
    const updatedMeasurements = [...measurementsData, measurement]

    storageStore.setData<Measurement[]>(storageKey, updatedMeasurements)
  }

  return { load, get, loading, set }
}

export default useMeasurements
