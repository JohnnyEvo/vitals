<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, onMounted, computed } from 'vue'
import useMeasurements from '../../composables/useMeasurements'
import { type Measurement } from '../../procedures/Patients/measurements'
import DataTable from '../DataTable.vue'
import { groupMeasurementsByType } from '../../utils/measurementFormatter'

const { t, locale } = useI18n()

const { patientId } = defineProps<{
  patientId: number
}>()

const { get: getMeasurements, loading: loadingMeasurements } = useMeasurements()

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
</script>

<template>
  <div>
    <h2 class="text-lg font-bold mb-4">{{ t('patients.show.tabs.measures') }}</h2>
    <div v-if="loadingMeasurements">
      <p role="status">{{ t('patients.show.loading') }}</p>
    </div>
    <div v-else>
      <div v-for="(measurements, type) in measurementsByType" :key="type" class="mb-4">
        <h3 class="font-bold mb-2">{{ getTypeLabel(type) }}</h3>
        <DataTable :headers="headers" :rows="measurements" />
      </div>
    </div>
  </div>
</template>
