<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, onMounted, computed, useTemplateRef } from 'vue'
import useMeasurements from '../../composables/useMeasurements'
import { type Measurement } from '../../procedures/Patients/measurements'
import DataTable from '../DataTable.vue'
import { groupMeasurementsByType } from '../../utils/measurementFormatter'
import Dialog from '../Dialog.vue'
import FormMeasurePatient, {
  type FormMeasurePatient as FormMeasurePatientType,
} from './FormMeasurePatient.vue'
import { useToastable } from '../../composables/useToastable'

const { t, locale } = useI18n()

const { patientId } = defineProps<{
  patientId: number
}>()

const {
  get: getMeasurements,
  loading: loadingMeasurements,
  set: setMeasurement,
} = useMeasurements()
const { show: showToast } = useToastable()

const measurements = ref<Measurement[]>([])

onMounted(async () => {
  measurements.value = await getMeasurements({ patientId })
})

const measurementsByType = computed(() =>
  groupMeasurementsByType({ measurements: measurements.value, locale: locale.value })
)

const headers = ['timestamp', 'value', 'unit', 'notes', 'measuredBy']

const getTypeLabel = (type: string) => {
  return t(`patients.measurements.types.${type}`)
}

const addMeasurementHandler = (measurement: FormMeasurePatientType) => {
  setMeasurement(measurement)
    .then(newMeasurement => {
      closeAddMeasurementModal()
      showToast(t('patients.measurements.addMeasurementModal.success'), 'success')
      measurements.value = [...measurements.value, newMeasurement]
    })
    .catch(error => {
      showToast(t('errors.addingMeasurement', { error: error.message }), 'error')
    })
}

const addMeasurementModal = useTemplateRef<InstanceType<typeof Dialog>>('addMeasurementModal')
const closeAddMeasurementModal = () => {
  addMeasurementModal.value?.close()
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-bold mb-4">{{ t('patients.show.tabs.measures') }}</h2>
      <button class="btn" @click="addMeasurementModal?.showModal?.()">
        {{ t('patients.measurements.add') }}
      </button>
    </div>
    <div v-if="loadingMeasurements">
      <p role="status">{{ t('patients.show.loading') }}</p>
    </div>
    <div v-else>
      <div v-for="(measurements, type) in measurementsByType" :key="type" class="mb-4">
        <h3 class="font-bold mb-2">{{ getTypeLabel(type) }}</h3>
        <DataTable
          :headers="headers"
          :rows="measurements"
          :caption="t('patients.measurements.table.caption', { type: getTypeLabel(type) })"
        />
      </div>
    </div>
  </div>

  <Dialog
    id="addMeasurementModal"
    ref="addMeasurementModal"
    :title="t('patients.measurements.addMeasurementModal.title')"
  >
    <FormMeasurePatient
      :patientId="patientId"
      @cancel="closeAddMeasurementModal"
      @save="addMeasurementHandler"
    />
  </Dialog>
</template>
