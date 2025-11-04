import { getPatient, type Patient } from '../procedures/Patients/patients'
import { useStorageStore } from '../stores/storageStore'
import { ref } from 'vue'
import { useToastable } from './useToastable'
import { useI18n } from 'vue-i18n'

const usePatient = () => {
  const storageStore = useStorageStore()
  const { t } = useI18n()
  const { show: showToast } = useToastable()

  const patient = ref<Patient | null>(null)
  const loading = ref(false)

  const load = async ({ patientId }: { patientId: number }) => {
    loading.value = true
    try {
      const patientData = await getPatient(patientId)
      storageStore.setData<Patient>('patient', patientData)
      patient.value = patientData
    } catch (error) {
      console.error('Error loading patient:', error)
      showToast(t('errors.loadingPatient'), 'error')
    } finally {
      loading.value = false
    }
  }

  const get = async ({ patientId }: { patientId: number }) => {
    const patientData = storageStore.getData<Patient>('patient')

    if (patientData) {
      patient.value = patientData
    } else {
      await load({ patientId })
    }

    return patient.value
  }

  return { load, get, loading }
}

export default usePatient
