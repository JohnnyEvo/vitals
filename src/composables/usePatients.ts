import getPatientsProcedure, { type Patient } from '../procedures/Patients/patients'
import { useStorageStore } from '../stores/storageStore'
import { ref } from 'vue'
import { useToastable } from './useToastable'
import { useI18n } from 'vue-i18n'

const usePatients = () => {
  const storageStore = useStorageStore()
  const { t } = useI18n()
  const { show: showToast } = useToastable()

  const patients = ref<Patient[]>(storageStore.getData<Patient[]>('patients') || [])
  const loading = ref(false)

  const load = async () => {
    loading.value = true
    try {
      const patientsData = await getPatientsProcedure()
      storageStore.setData<Patient[]>('patients', patientsData)
      patients.value = patientsData
    } catch (error) {
      console.error('Error loading patients:', error)
      showToast(t('errors.loadingPatients'), 'error')
    } finally {
      loading.value = false
    }
  }

  const get = async () => {
    const patientsData = storageStore.getData<Patient[]>('patients')

    if (patientsData) {
      patients.value = patientsData
    } else {
      await load()
    }

    return patients.value
  }

  return { load, get, loading }
}

export default usePatients
